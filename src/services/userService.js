const { wrapCollection } = require("../utils/collectionWrapper");

const users = wrapCollection("users");

// Get users with filters
exports.getUsers = async (filters) => {
    const query = {};
    
    if (filters.workspace) {
        query["workspaces.gid"] = filters.workspace;
    }
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await users.find(query, { limit, skip: offset });
};

// Get user by ID
exports.getUserById = async (userId) => {
    return await users.findById(userId);
};

// Update a user
exports.updateUser = async (userId, updateData) => {
    return await users.updateById(userId, updateData);
};

// Get user's favorites
exports.getFavorites = async (userId, filters) => {
    const user = await users.findById(userId);
    if (!user) {
        throw new Error("User not found");
    }
    
    return [];
};

// Get users in a team
exports.getUsersInTeam = async (teamId, filters) => {
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await users.find({}, { limit, skip: offset });
};

// Get users in a workspace
exports.getUsersInWorkspace = async (workspaceId, filters) => {
    const query = { "workspaces.gid": workspaceId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await users.find(query, { limit, skip: offset });
};

// Get a user in a workspace or organization
exports.getUserInWorkspace = async (workspaceId, userId) => {
    const user = await users.findById(userId);
    if (!user) {
        return null;
    }
    
    const isInWorkspace = user.workspaces.some(w => w.gid === workspaceId);
    if (!isInWorkspace) {
        return null;
    }
    
    return user;
};

// Update a user in a workspace or organization
exports.updateUserInWorkspace = async (workspaceId, userId, updateData) => {
    const user = await users.findById(userId);
    if (!user) {
        return null;
    }
    
    const isInWorkspace = user.workspaces.some(w => w.gid === workspaceId);
    if (!isInWorkspace) {
        return null;
    }
    
    return await users.updateById(userId, updateData);
};

