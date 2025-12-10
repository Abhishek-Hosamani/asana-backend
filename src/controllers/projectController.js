const projectService = require("../services/projectService");

// Get multiple projects
exports.getProjects = async (req, res) => {
    try {
        const projects = await projectService.getProjects(req.query);
        res.status(200).json({ data: projects });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get a project
exports.getProject = async (req, res) => {
    try {
        const project = await projectService.getProjectById(req.params.project_gid);
        if (!project) {
            return res.status(404).json({ errors: [{ message: "Project not found" }] });
        }
        res.status(200).json({ data: project });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Create a project
exports.createProject = async (req, res) => {
    try {
        const project = await projectService.createProject(req.body);
        res.status(201).json({ data: project });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Update a project
exports.updateProject = async (req, res) => {
    try {
        const project = await projectService.updateProject(req.params.project_gid, req.body);
        if (!project) {
            return res.status(404).json({ errors: [{ message: "Project not found" }] });
        }
        res.status(200).json({ data: project });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Delete a project
exports.deleteProject = async (req, res) => {
    try {
        const result = await projectService.deleteProject(req.params.project_gid);
        if (!result) {
            return res.status(404).json({ errors: [{ message: "Project not found" }] });
        }
        res.status(200).json({ data: {} });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Duplicate a project
exports.duplicateProject = async (req, res) => {
    try {
        const project = await projectService.duplicateProject(req.params.project_gid, req.body);
        res.status(201).json({ data: project });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get projects in a team
exports.getProjectsInTeam = async (req, res) => {
    try {
        const projects = await projectService.getProjectsInTeam(req.params.team_gid, req.query);
        res.status(200).json({ data: projects });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Create project in team
exports.createProjectInTeam = async (req, res) => {
    try {
        const project = await projectService.createProjectInTeam(req.params.team_gid, req.body);
        res.status(201).json({ data: project });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get all projects in workspace
exports.getProjectsInWorkspace = async (req, res) => {
    try {
        const projects = await projectService.getProjectsInWorkspace(req.params.workspace_gid, req.query);
        res.status(200).json({ data: projects });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Create project in workspace
exports.createProjectInWorkspace = async (req, res) => {
    try {
        const project = await projectService.createProjectInWorkspace(req.params.workspace_gid, req.body);
        res.status(201).json({ data: project });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Add custom field to project
exports.addCustomField = async (req, res) => {
    try {
        const project = await projectService.addCustomField(req.params.project_gid, req.body);
        res.status(200).json({ data: project });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Remove custom field from project
exports.removeCustomField = async (req, res) => {
    try {
        const project = await projectService.removeCustomField(req.params.project_gid, req.body);
        res.status(200).json({ data: project });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get task count
exports.getTaskCount = async (req, res) => {
    try {
        const count = await projectService.getTaskCount(req.params.project_gid);
        res.status(200).json({ data: { num_tasks: count } });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Add users to project
exports.addUsers = async (req, res) => {
    try {
        const project = await projectService.addUsers(req.params.project_gid, req.body);
        res.status(200).json({ data: project });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Remove users from project
exports.removeUsers = async (req, res) => {
    try {
        const project = await projectService.removeUsers(req.params.project_gid, req.body);
        res.status(200).json({ data: project });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Add followers to project
exports.addFollowers = async (req, res) => {
    try {
        const project = await projectService.addFollowers(req.params.project_gid, req.body);
        res.status(200).json({ data: project });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Remove followers from project
exports.removeFollowers = async (req, res) => {
    try {
        const project = await projectService.removeFollowers(req.params.project_gid, req.body);
        res.status(200).json({ data: project });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Create a project template from a project
exports.saveAsTemplate = async (req, res) => {
    try {
        const template = await projectService.saveAsTemplate(req.params.project_gid, req.body);
        res.status(201).json({ data: template });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

