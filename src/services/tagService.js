const { wrapCollection } = require("../utils/collectionWrapper");

const tags = wrapCollection("tags");
const workspaces = wrapCollection("workspaces");

// Get tags with filters
exports.getTags = async (filters) => {
    const query = {};
    
    if (filters.workspace) {
        query["workspace.gid"] = filters.workspace;
    }
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await tags.find(query, { limit, skip: offset });
};

// Create a new tag
exports.createTag = async (tagData) => {
    return await tags.insert(tagData);
};

// Get tag by ID
exports.getTagById = async (tagId) => {
    return await tags.findById(tagId);
};

// Update a tag
exports.updateTag = async (tagId, updateData) => {
    return await tags.updateById(tagId, updateData);
};

// Delete a tag
exports.deleteTag = async (tagId) => {
    return await tags.deleteById(tagId);
};

// Get tags in workspace
exports.getTagsInWorkspace = async (workspaceId, filters) => {
    const query = { "workspace.gid": workspaceId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await tags.find(query, { limit, skip: offset });
};

// Create tag in workspace
exports.createTagInWorkspace = async (workspaceId, tagData) => {
    const workspace = await workspaces.findById(workspaceId);
    if (!workspace) {
        throw new Error("Workspace not found");
    }
    
    tagData.workspace = {
        gid: workspace._id.toString(),
        resource_type: "workspace",
        name: workspace.name
    };
    
    return await tags.insert(tagData);
};

