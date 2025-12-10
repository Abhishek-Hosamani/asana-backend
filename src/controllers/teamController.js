const teamService = require("../services/teamService");

// Create a team
exports.createTeam = async (req, res) => {
    try {
        const team = await teamService.createTeam(req.body);
        res.status(201).json({ data: team });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get a team
exports.getTeam = async (req, res) => {
    try {
        const team = await teamService.getTeamById(req.params.team_gid);
        if (!team) {
            return res.status(404).json({ errors: [{ message: "Team not found" }] });
        }
        res.status(200).json({ data: team });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Update a team
exports.updateTeam = async (req, res) => {
    try {
        const team = await teamService.updateTeam(req.params.team_gid, req.body);
        if (!team) {
            return res.status(404).json({ errors: [{ message: "Team not found" }] });
        }
        res.status(200).json({ data: team });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get teams in workspace
exports.getTeamsInWorkspace = async (req, res) => {
    try {
        const teams = await teamService.getTeamsInWorkspace(req.params.workspace_gid, req.query);
        res.status(200).json({ data: teams });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Create a team in workspace
exports.createTeamInWorkspace = async (req, res) => {
    try {
        const team = await teamService.createTeamInWorkspace(req.params.workspace_gid, req.body);
        res.status(201).json({ data: team });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get teams for user
exports.getTeamsForUser = async (req, res) => {
    try {
        const teams = await teamService.getTeamsForUser(req.params.user_gid, req.query);
        res.status(200).json({ data: teams });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Add user to team
exports.addUser = async (req, res) => {
    try {
        const result = await teamService.addUser(req.params.team_gid, req.body);
        res.status(200).json({ data: result });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Remove user from team
exports.removeUser = async (req, res) => {
    try {
        const result = await teamService.removeUser(req.params.team_gid, req.body);
        res.status(200).json({ data: result });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

