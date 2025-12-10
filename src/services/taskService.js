const { wrapCollection } = require("../utils/collectionWrapper");

const tasks = wrapCollection("tasks");
const projects = wrapCollection("projects");
const sections = wrapCollection("sections");
const tags = wrapCollection("tags");
const users = wrapCollection("users");
const workspaces = wrapCollection("workspaces");

const normalizePayload = (data) => (data && data.data ? data.data : data) || {};

const hydrateAssignee = async (assigneeId) => {
    if (!assigneeId) return undefined;
    const user = await users.findById(assigneeId);
    return user
        ? { gid: user.gid, resource_type: "user", name: user.name, email: user.email }
        : undefined;
};

const hydrateWorkspace = async (workspaceId) => {
    if (!workspaceId) return null;
    const ws = await workspaces.findById(workspaceId);
    if (!ws) {
        throw new Error("Workspace not found");
    }
    return { gid: ws.gid, resource_type: "workspace", name: ws.name };
};

const hydrateProjects = async (projectIds = []) => {
    const ids = Array.isArray(projectIds) ? projectIds : [];
    const results = [];
    for (const id of ids) {
        const proj = await projects.findById(id);
        if (proj) {
            results.push({ gid: proj.gid, resource_type: "project", name: proj.name });
        }
    }
    return results;
};

// Get tasks with filters
exports.getTasks = async (filters) => {
    const query = {};
    
    if (filters.assignee) {
        query["assignee.gid"] = filters.assignee;
    }
    if (filters.project) {
        query["projects.gid"] = filters.project;
    }
    if (filters.section) {
        query["memberships.section.gid"] = filters.section;
    }
    if (filters.workspace) {
        query["workspace.gid"] = filters.workspace;
    }
    if (filters.completed_since) {
        query.completed_at = { $gte: new Date(filters.completed_since) };
    }
    if (filters.modified_since) {
        query.modified_at = { $gte: new Date(filters.modified_since) };
    }
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await tasks.find(query, { limit, skip: offset });
};

// Get task by ID
exports.getTaskById = async (taskId) => {
    return await tasks.findById(taskId);
};

// Create a new task
exports.createTask = async (taskData) => {
    const payload = normalizePayload(taskData);

    const workspace = await hydrateWorkspace(payload.workspace);
    if (!workspace) {
        throw new Error("Workspace is required");
    }

    const assignee = await hydrateAssignee(payload.assignee);
    const projectList = await hydrateProjects(payload.projects);

    const now = new Date();
    const doc = {
        ...payload,
        workspace,
        projects: projectList,
        assignee,
        resource_type: payload.resource_type || "task",
        resource_subtype: payload.resource_subtype || "default_task",
        completed: payload.completed || false,
        created_at: payload.created_at || now,
        modified_at: payload.modified_at || now
    };

    return await tasks.insert(doc);
};

// Update a task
exports.updateTask = async (taskId, updateData) => {
    const payload = normalizePayload(updateData);

    const existing = await tasks.findById(taskId);
    if (!existing) {
        return null;
    }

    const assignee = payload.assignee ? await hydrateAssignee(payload.assignee) : existing.assignee;
    const projects = payload.projects ? await hydrateProjects(payload.projects) : existing.projects;
    const workspace = payload.workspace ? await hydrateWorkspace(payload.workspace) : existing.workspace;

    const update = {
        ...payload,
        assignee,
        projects,
        workspace,
        modified_at: new Date()
    };

    // Avoid overwriting gid with user input
    delete update.gid;

    const updated = await tasks.updateById(taskId, update);
    return updated;
};

// Delete a task
exports.deleteTask = async (taskId) => {
    return await tasks.deleteById(taskId);
};

// Duplicate a task
exports.duplicateTask = async (taskId, options) => {
    const originalTask = await tasks.findById(taskId);
    if (!originalTask) {
        throw new Error("Task not found");
    }
    
    const { _id, gid, created_at, modified_at, ...taskData } = originalTask;
    
    if (options.name) {
        taskData.name = options.name;
    }
    
    if (!options.include_subtasks) {
        taskData.num_subtasks = 0;
    }
    
    if (!options.include_attachments) {
        // Attachments would be handled separately
    }
    
    return await tasks.insert(taskData);
};

// Get tasks from a project
exports.getTasksFromProject = async (projectId, filters) => {
    const query = { "projects.gid": projectId };
    
    if (filters.completed_since) {
        query.completed_at = { $gte: new Date(filters.completed_since) };
    }
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await tasks.find(query, { limit, skip: offset });
};

// Get tasks from a section
exports.getTasksFromSection = async (sectionId, filters) => {
    const query = { "memberships.section.gid": sectionId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await tasks.find(query, { limit, skip: offset });
};

// Get tasks from a tag
exports.getTasksFromTag = async (tagId, filters) => {
    const query = { "tags.gid": tagId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await tasks.find(query, { limit, skip: offset });
};

// Get tasks from a user task list
exports.getTasksFromUserTaskList = async (userTaskListId, filters) => {
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await tasks.find({}, { limit, skip: offset });
};

// Get subtasks
exports.getSubtasks = async (taskId, filters) => {
    const query = { "parent.gid": taskId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await tasks.find(query, { limit, skip: offset });
};

// Create a subtask
exports.createSubtask = async (parentId, taskData) => {
    const parentTask = await tasks.findById(parentId);
    if (!parentTask) {
        throw new Error("Parent task not found");
    }
    
    taskData.parent = {
        gid: parentTask.gid,
        resource_type: "task",
        name: parentTask.name,
        resource_subtype: parentTask.resource_subtype
    };
    
    const savedSubtask = await tasks.insert(taskData);
    
    await tasks.updateById(parentId, { num_subtasks: (parentTask.num_subtasks || 0) + 1 });
    
    return savedSubtask;
};

// Set parent of a task
exports.setParent = async (taskId, data) => {
    const task = await tasks.findById(taskId);
    if (!task) {
        throw new Error("Task not found");
    }
    
    if (data.parent) {
        const parentTask = await tasks.findById(data.parent);
        if (!parentTask) {
            throw new Error("Parent task not found");
        }
        
        const parent = {
            gid: parentTask.gid,
            resource_type: "task",
            name: parentTask.name,
            resource_subtype: parentTask.resource_subtype
        };
        
        await tasks.updateById(data.parent, { num_subtasks: (parentTask.num_subtasks || 0) + 1 });
        return await tasks.updateById(taskId, { parent });
    }
    
    return task;
};

// Get dependencies
exports.getDependencies = async (taskId) => {
    const task = await tasks.findById(taskId);
    if (!task) {
        throw new Error("Task not found");
    }
    return task.dependencies || [];
};

// Set dependencies
exports.setDependencies = async (taskId, data) => {
    const task = await tasks.findById(taskId);
    if (!task) {
        throw new Error("Task not found");
    }
    
    const dependencies = data.dependencies
        ? data.dependencies.map(dep => ({ gid: dep, resource_type: "task" }))
        : [];
    
    return await tasks.updateById(taskId, { dependencies });
};

// Unlink dependencies
exports.unlinkDependencies = async (taskId, data) => {
    const task = await tasks.findById(taskId);
    if (!task) {
        throw new Error("Task not found");
    }
    
    const dependencies = data.dependencies
        ? (task.dependencies || []).filter(dep => !data.dependencies.includes(dep.gid))
        : task.dependencies;
    
    return await tasks.updateById(taskId, { dependencies });
};

// Get dependents
exports.getDependents = async (taskId) => {
    const task = await tasks.findById(taskId);
    if (!task) {
        throw new Error("Task not found");
    }
    return task.dependents || [];
};

// Set dependents
exports.setDependents = async (taskId, data) => {
    const task = await tasks.findById(taskId);
    if (!task) {
        throw new Error("Task not found");
    }
    
    const dependents = data.dependents
        ? data.dependents.map(dep => ({ gid: dep, resource_type: "task" }))
        : [];
    
    return await tasks.updateById(taskId, { dependents });
};

// Unlink dependents
exports.unlinkDependents = async (taskId, data) => {
    const task = await tasks.findById(taskId);
    if (!task) {
        throw new Error("Task not found");
    }
    
    const dependents = data.dependents
        ? (task.dependents || []).filter(dep => !data.dependents.includes(dep.gid))
        : task.dependents;
    
    return await tasks.updateById(taskId, { dependents });
};

// Add project to task
exports.addProject = async (taskId, data) => {
    const task = await tasks.findById(taskId);
    if (!task) {
        throw new Error("Task not found");
    }
    
    const project = await projects.findById(data.project);
    if (!project) {
        throw new Error("Project not found");
    }
    
    const projectsList = task.projects || [];
    const projectExists = projectsList.some(p => p.gid === project.gid);
    if (!projectExists) {
        projectsList.push({
            gid: project.gid,
            resource_type: "project",
            name: project.name
        });
    }
    
    let memberships = task.memberships || [];
    if (data.section) {
        const section = await sections.findById(data.section);
        if (section) {
            const membership = {
                project: {
                    gid: project.gid,
                    resource_type: "project",
                    name: project.name
                },
                section: {
                    gid: section.gid,
                    resource_type: "section",
                    name: section.name
                }
            };
            memberships = [...memberships, membership];
        }
    }
    
    return await tasks.updateById(taskId, {
        projects: projectsList,
        memberships
    });
};

// Remove project from task
exports.removeProject = async (taskId, data) => {
    const task = await tasks.findById(taskId);
    if (!task) {
        throw new Error("Task not found");
    }
    
    const projects = (task.projects || []).filter(p => p.gid !== data.project);
    const memberships = (task.memberships || []).filter(m => m.project.gid !== data.project);
    
    return await tasks.updateById(taskId, { projects, memberships });
};

// Get tags from task
exports.getTags = async (taskId) => {
    const task = await tasks.findById(taskId);
    if (!task) {
        throw new Error("Task not found");
    }
    
    return task.tags || [];
};

// Add tag to task
exports.addTag = async (taskId, data) => {
    const task = await tasks.findById(taskId);
    if (!task) {
        throw new Error("Task not found");
    }
    
    const tag = await tags.findById(data.tag);
    if (!tag) {
        throw new Error("Tag not found");
    }
    
    const taskTags = task.tags || [];
    const tagExists = taskTags.some(t => t.gid === tag.gid);
    if (!tagExists) {
        taskTags.push({
            gid: tag.gid,
            resource_type: "tag",
            name: tag.name
        });
    }
    
    return await tasks.updateById(taskId, { tags: taskTags });
};

// Remove tag from task
exports.removeTag = async (taskId, data) => {
    const task = await tasks.findById(taskId);
    if (!task) {
        throw new Error("Task not found");
    }
    
    const tagsList = (task.tags || []).filter(t => t.gid !== data.tag);
    return await tasks.updateById(taskId, { tags: tagsList });
};

// Add followers to task
exports.addFollowers = async (taskId, data) => {
    const task = await tasks.findById(taskId);
    if (!task) {
        throw new Error("Task not found");
    }
    
    const followers = task.followers || [];
    
    for (const followerId of data.followers) {
        const user = await users.findById(followerId);
        if (user) {
            const followerExists = followers.some(f => f.gid === user.gid);
            if (!followerExists) {
                followers.push({
                    gid: user.gid,
                    resource_type: "user",
                    name: user.name
                });
            }
        }
    }
    
    return await tasks.updateById(taskId, { followers });
};

// Remove followers from task
exports.removeFollowers = async (taskId, data) => {
    const task = await tasks.findById(taskId);
    if (!task) {
        throw new Error("Task not found");
    }
    
    const followers = (task.followers || []).filter(f => !data.followers.includes(f.gid));
    
    return await tasks.updateById(taskId, { followers });
};

// Search tasks in workspace
exports.searchTasksInWorkspace = async (workspaceId, filters) => {
    const query = { "workspace.gid": workspaceId };
    
    if (filters.text) {
        query.$or = [
            { name: { $regex: filters.text, $options: "i" } },
            { notes: { $regex: filters.text, $options: "i" } }
        ];
    }
    
    if (filters.resource_subtype) {
        query.resource_subtype = filters.resource_subtype;
    }
    
    if (filters.completed) {
        query.completed = filters.completed === "true";
    }
    
    if (filters.assignee) {
        query["assignee.gid"] = filters.assignee;
    }
    
    if (filters.projects) {
        query["projects.gid"] = { $in: filters.projects.split(",") };
    }
    
    if (filters.tags) {
        query["tags.gid"] = { $in: filters.tags.split(",") };
    }
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    const sortBy = filters.sort_by || "modified_at";
    const sortOrder = filters.sort_ascending === "true" ? 1 : -1;
    
    const cursor = tasks.raw().find(query).sort({ [sortBy]: sortOrder }).limit(limit).skip(offset);
    const docs = await cursor.toArray();
    return docs.map(doc => ({
        ...doc,
        gid: doc._id?.toString()
    }));
};

