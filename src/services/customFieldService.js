const { wrapCollection } = require("../utils/collectionWrapper");

const customFields = wrapCollection("customfields");

// Create a new custom field
exports.createCustomField = async (customFieldData) => {
    return await customFields.insert(customFieldData);
};

// Get custom field by ID
exports.getCustomFieldById = async (customFieldId) => {
    return await customFields.findById(customFieldId);
};

// Update a custom field
exports.updateCustomField = async (customFieldId, updateData) => {
    return await customFields.updateById(customFieldId, updateData);
};

// Delete a custom field
exports.deleteCustomField = async (customFieldId) => {
    return await customFields.deleteById(customFieldId);
};

// Get workspace's custom fields
exports.getWorkspaceCustomFields = async (workspaceId, filters) => {
    const query = { "workspace.gid": workspaceId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await customFields.find(query, { limit, skip: offset });
};

