const { wrapCollection } = require("../utils/collectionWrapper");

const projects = wrapCollection("projects");
const tasks = wrapCollection("tasks");
const teams = wrapCollection("teams");
const workspaces = wrapCollection("workspaces");
const customFields = wrapCollection("customfields");
const users = wrapCollection("users");
const projectTemplates = wrapCollection("projecttemplates");

const normalizePayload = (data) => (data && data.data ? data.data : data) || {};

const hydrateWorkspace = async (workspaceId) => {
    if (!workspaceId) {
        throw new Error("Workspace is required");
    }
    const ws = await workspaces.findById(workspaceId);
    if (!ws) {
        throw new Error("Workspace not found");
    }
    return { gid: ws.gid, resource_type: ws.resource_type || "workspace", name: ws.name };
};

const hydrateTeam = async (teamId) => {
    if (!teamId) {
        return null;
    }
    const team = await teams.findById(teamId);
    if (!team) {
        throw new Error("Team not found");
    }
    return { gid: team.gid, resource_type: team.resource_type || "team", name: team.name };
};

const hydrateOwner = async (ownerId) => {
    if (!ownerId) {
        return null;
    }
    const user = await users.findById(ownerId);
    if (!user) {
        return null;
    }
    return { gid: user.gid, resource_type: "user", name: user.name, email: user.email };
};

const buildProjectDoc = async (payload, workspace) => {
    const now = new Date();
    const owner = await hydrateOwner(payload.owner);
    const team = payload.team ? await hydrateTeam(payload.team) : null;
    const name = payload.name;
    if (!name) {
        throw new Error("Project name is required");
    }

    const members = owner ? [{ gid: owner.gid, resource_type: "user", name: owner.name }] : [];
    const followers = owner ? [{ gid: owner.gid, resource_type: "user", name: owner.name }] : [];

    return {
        resource_type: "project",
        name,
        notes: payload.notes || "",
        archived: Boolean(payload.archived),
        public: Boolean(payload.public),
        privacy_setting: payload.privacy_setting || "private",
        default_view: payload.default_view || "list",
        default_access_level: payload.default_access_level || "editor",
        minimum_access_level_for_customization: payload.minimum_access_level_for_customization || "editor",
        minimum_access_level_for_sharing: payload.minimum_access_level_for_sharing || "editor",
        current_status: payload.current_status || null,
        current_status_update: payload.current_status_update || null,
        completed: payload.completed || false,
        completed_at: payload.completed_at || null,
        completed_by: payload.completed_by || null,
        start_on: payload.start_on || null,
        due_date: payload.due_date || null,
        due_on: payload.due_on || null,
        color: payload.color || null,
        icon: payload.icon || "list",
        workspace,
        team,
        owner,
        members,
        followers,
        custom_field_settings: payload.custom_field_settings || [],
        custom_fields: payload.custom_fields || [],
        created_at: payload.created_at || now,
        modified_at: payload.modified_at || now,
        // permalink resembles Asana format; replace with real host if needed.
        permalink_url: payload.permalink_url || `https://app.asana.com/1/${workspace.gid}/project/__PROJECT_ID__`
    };
};

// Get projects with filters
exports.getProjects = async (filters) => {
    const query = {};

    if (filters.workspace) {
        query["workspace.gid"] = filters.workspace;
    }
    if (filters.team) {
        query["team.gid"] = filters.team;
    }
    if (filters.archived === "true") {
        query.archived = true;
    }
    if (filters.archived === "false") {
        query.archived = false;
    }

    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;

    return await projects.find(query, { limit, skip: offset });
};

// Get project by ID
exports.getProjectById = async (projectId) => {
    return await projects.findById(projectId);
};

// Create a new project
exports.createProject = async (projectData) => {
    const payload = normalizePayload(projectData);
    const workspace = await hydrateWorkspace(payload.workspace);
    const doc = await buildProjectDoc(payload, workspace);
    const saved = await projects.insert(doc);
    if (saved && saved.permalink_url) {
        saved.permalink_url = doc.permalink_url.replace("__PROJECT_ID__", saved.gid);
    }
    return saved;
};

// Update a project
exports.updateProject = async (projectId, updateData) => {
    const payload = normalizePayload(updateData);

    const existing = await projects.findById(projectId);
    if (!existing) {
        return null;
    }

    const workspace = payload.workspace ? await hydrateWorkspace(payload.workspace) : existing.workspace;
    const team = payload.team ? await hydrateTeam(payload.team) : existing.team;
    const owner = payload.owner ? await hydrateOwner(payload.owner) : existing.owner;

    const update = {
        ...existing,
        ...payload,
        workspace,
        team,
        owner,
        modified_at: new Date()
    };

    delete update.gid;
    const updated = await projects.updateById(projectId, update);
    if (updated && updated.permalink_url) {
        updated.permalink_url = (payload.permalink_url || existing.permalink_url || update.permalink_url || "").replace("__PROJECT_ID__", updated.gid);
    }
    return updated;
};

// Delete a project
exports.deleteProject = async (projectId) => {
    return await projects.deleteById(projectId);
};

// Duplicate a project
exports.duplicateProject = async (projectId, options) => {
    const originalProject = await projects.findById(projectId);
    if (!originalProject) {
        throw new Error("Project not found");
    }

    const { gid, _id, created_at, modified_at, ...projectData } = originalProject;

    if (options.name) {
        projectData.name = options.name;
    }

    return await projects.insert(projectData);
};

// Get projects in a team
exports.getProjectsInTeam = async (teamId, filters) => {
    const query = { "team.gid": teamId };

    if (filters.archived === "true") {
        query.archived = true;
    }
    if (filters.archived === "false") {
        query.archived = false;
    }

    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;

    return await projects.find(query, { limit, skip: offset });
};

// Create project in team
exports.createProjectInTeam = async (teamId, projectData) => {
    const team = await teams.findById(teamId);
    if (!team) {
        throw new Error("Team not found");
    }

    projectData.team = {
        gid: team._id.toString(),
        resource_type: "team",
        name: team.name
    };

    return await projects.insert(projectData);
};

// Get projects in workspace
exports.getProjectsInWorkspace = async (workspaceId, filters) => {
    const query = { "workspace.gid": workspaceId };

    if (filters.archived === "true") {
        query.archived = true;
    }
    if (filters.archived === "false") {
        query.archived = false;
    }

    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;

    return await projects.find(query, { limit, skip: offset });
};

// Create project in workspace
exports.createProjectInWorkspace = async (workspaceId, projectData) => {
    const payload = normalizePayload(projectData);
    const workspace = await hydrateWorkspace(workspaceId);
    const doc = await buildProjectDoc({ ...payload, workspace: workspace.gid }, workspace);
    const saved = await projects.insert(doc);
    if (saved && saved.permalink_url) {
        saved.permalink_url = doc.permalink_url.replace("__PROJECT_ID__", saved.gid);
    }
    return saved;
};

// Add custom field to project
exports.addCustomField = async (projectId, data) => {
    const project = await projects.findById(projectId);
    if (!project) {
        throw new Error("Project not found");
    }

    const customField = await customFields.findById(data.custom_field);
    if (!customField) {
        throw new Error("Custom field not found");
    }

    return project;
};

// Remove custom field from project
exports.removeCustomField = async (projectId, data) => {
    const project = await projects.findById(projectId);
    if (!project) {
        throw new Error("Project not found");
    }

    return project;
};

// Get task count
exports.getTaskCount = async (projectId) => {
    const count = await tasks.countDocuments({ "projects.gid": projectId });
    return count;
};

// Add users to project
exports.addUsers = async (projectId, data) => {
    const project = await projects.findById(projectId);
    if (!project) {
        throw new Error("Project not found");
    }

    return project;
};

// Remove users from project
exports.removeUsers = async (projectId, data) => {
    const project = await projects.findById(projectId);
    if (!project) {
        throw new Error("Project not found");
    }

    return project;
};

// Add followers to project
exports.addFollowers = async (projectId, data) => {
    const project = await projects.findById(projectId);
    if (!project) {
        throw new Error("Project not found");
    }

    return project;
};

// Remove followers from project
exports.removeFollowers = async (projectId, data) => {
    const project = await projects.findById(projectId);
    if (!project) {
        throw new Error("Project not found");
    }

    return project;
};

// Create a project template from a project
exports.saveAsTemplate = async (projectId, templateData) => {
    const project = await projects.findById(projectId);
    if (!project) {
        throw new Error("Project not found");
    }

    const template = await projectTemplates.insert({
        name: templateData.name || project.name + " Template",
        description: project.notes || "",
        color: project.color,
        public: templateData.public !== undefined ? templateData.public : project.public,
        team: project.team,
        owner: project.owner
    });

    return template;
};

