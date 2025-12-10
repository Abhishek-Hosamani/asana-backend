const workspaceService = require("../services/workspaceService");

// Get multiple workspaces
exports.getWorkspaces = async (req, res) => {
    try {
        const workspaces = await workspaceService.getWorkspaces(req.query);
        res.status(200).json({ data: workspaces });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get a workspace
exports.getWorkspace = async (req, res) => {
    try {
        const workspace = await workspaceService.getWorkspaceById(req.params.workspace_gid);
        if (!workspace) {
            return res.status(404).json({ errors: [{ message: "Workspace not found" }] });
        }
        res.status(200).json({ data: workspace });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Update a workspace
exports.updateWorkspace = async (req, res) => {
    try {
        const workspace = await workspaceService.updateWorkspace(req.params.workspace_gid, req.body);
        if (!workspace) {
            return res.status(404).json({ errors: [{ message: "Workspace not found" }] });
        }
        res.status(200).json({ data: workspace });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Create a workspace
exports.createWorkspace = async (req, res) => {
    try {
        const workspace = await workspaceService.createWorkspace(req.body);
        res.status(201).json({ data: workspace });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Add user to workspace
exports.addUser = async (req, res) => {
    try {
        const result = await workspaceService.addUser(req.params.workspace_gid, req.body);
        res.status(200).json({ data: result });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Remove user from workspace
exports.removeUser = async (req, res) => {
    try {
        const result = await workspaceService.removeUser(req.params.workspace_gid, req.body);
        res.status(200).json({ data: result });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

