const { wrapCollection } = require("../utils/collectionWrapper");

const webhooks = wrapCollection("webhooks");

// Get webhooks with filters
exports.getWebhooks = async (filters) => {
    const query = {};
    
    if (filters.workspace) {
        query["resource.gid"] = filters.workspace;
    }
    if (filters.resource) {
        query["resource.gid"] = filters.resource;
    }
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await webhooks.find(query, { limit, skip: offset });
};

// Create a new webhook
exports.createWebhook = async (webhookData) => {
    return await webhooks.insert(webhookData);
};

// Get webhook by ID
exports.getWebhookById = async (webhookId) => {
    return await webhooks.findById(webhookId);
};

// Update a webhook
exports.updateWebhook = async (webhookId, updateData) => {
    return await webhooks.updateById(webhookId, updateData);
};

// Delete a webhook
exports.deleteWebhook = async (webhookId) => {
    return await webhooks.deleteById(webhookId);
};

