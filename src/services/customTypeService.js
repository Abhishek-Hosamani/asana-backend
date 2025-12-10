const { wrapCollection } = require("../utils/collectionWrapper");

const customTypes = wrapCollection("customtypes");

// Get all custom types associated with an object
exports.getCustomTypes = async (filters) => {
    const query = {};
    
    if (filters.workspace) {
        query["workspace.gid"] = filters.workspace;
    }
    if (filters.enabled !== undefined) {
        query.enabled = filters.enabled === "true";
    }
    
    const limit = parseInt(filters.limit) || 50;
    const offset = parseInt(filters.offset) || 0;
    
    return await customTypes.find(query, { limit, skip: offset });
};

// Get a custom type by ID
exports.getCustomTypeById = async (customTypeId) => {
    return await customTypes.findById(customTypeId);
};

