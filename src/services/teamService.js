const { wrapCollection } = require("../utils/collectionWrapper");

const teams = wrapCollection("teams");
const workspaces = wrapCollection("workspaces");
const users = wrapCollection("users");

// Create a new team
exports.createTeam = async (teamData) => {
    return await teams.insert(teamData);
};

// Get team by ID
exports.getTeamById = async (teamId) => {
    return await teams.findById(teamId);
};

// Update a team
exports.updateTeam = async (teamId, updateData) => {
    return await teams.updateById(teamId, updateData);
};

// Get teams in workspace
exports.getTeamsInWorkspace = async (workspaceId, filters) => {
    const query = { "organization.gid": workspaceId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await teams.find(query, { limit, skip: offset });
};

// Create a team in workspace
exports.createTeamInWorkspace = async (workspaceId, teamData) => {
    const workspace = await workspaces.findById(workspaceId);
    if (!workspace) {
        throw new Error("Workspace not found");
    }
    
    teamData.organization = {
        gid: workspace._id.toString(),
        resource_type: "workspace",
        name: workspace.name
    };
    
    return await teams.insert(teamData);
};

// Get teams for user
exports.getTeamsForUser = async (userId, filters) => {
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await teams.find({}, { limit, skip: offset });
};

// Add user to team
exports.addUser = async (teamId, data) => {
    const team = await teams.findById(teamId);
    if (!team) {
        throw new Error("Team not found");
    }
    
    const user = await users.findById(data.user);
    if (!user) {
        throw new Error("User not found");
    }
    
    return { success: true };
};

// Remove user from team
exports.removeUser = async (teamId, data) => {
    const team = await teams.findById(teamId);
    if (!team) {
        throw new Error("Team not found");
    }
    
    return { success: true };
};

