const userService = require("../services/userService");

// Get multiple users
exports.getUsers = async (req, res) => {
    try {
        const users = await userService.getUsers(req.query);
        res.status(200).json({ data: users });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get a user
exports.getUser = async (req, res) => {
    try {
        const user = await userService.getUserById(req.params.user_gid);
        if (!user) {
            return res.status(404).json({ errors: [{ message: "User not found" }] });
        }
        res.status(200).json({ data: user });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Update a user
exports.updateUser = async (req, res) => {
    try {
        const user = await userService.updateUser(req.params.user_gid, req.body);
        if (!user) {
            return res.status(404).json({ errors: [{ message: "User not found" }] });
        }
        res.status(200).json({ data: user });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get user's favorites
exports.getFavorites = async (req, res) => {
    try {
        const favorites = await userService.getFavorites(req.params.user_gid, req.query);
        res.status(200).json({ data: favorites });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get users in a team
exports.getUsersInTeam = async (req, res) => {
    try {
        const users = await userService.getUsersInTeam(req.params.team_gid, req.query);
        res.status(200).json({ data: users });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get users in a workspace
exports.getUsersInWorkspace = async (req, res) => {
    try {
        const users = await userService.getUsersInWorkspace(req.params.workspace_gid, req.query);
        res.status(200).json({ data: users });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get a user in a workspace or organization
exports.getUserInWorkspace = async (req, res) => {
    try {
        const user = await userService.getUserInWorkspace(req.params.workspace_gid, req.params.user_gid);
        if (!user) {
            return res.status(404).json({ errors: [{ message: "User not found in workspace" }] });
        }
        res.status(200).json({ data: user });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Update a user in a workspace or organization
exports.updateUserInWorkspace = async (req, res) => {
    try {
        const user = await userService.updateUserInWorkspace(req.params.workspace_gid, req.params.user_gid, req.body);
        if (!user) {
            return res.status(404).json({ errors: [{ message: "User not found in workspace" }] });
        }
        res.status(200).json({ data: user });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

