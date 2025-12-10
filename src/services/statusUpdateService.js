const { wrapCollection } = require("../utils/collectionWrapper");

const statusUpdates = wrapCollection("statusupdates");

// Get status update by ID
exports.getStatusUpdateById = async (statusUpdateId) => {
    return await statusUpdates.findById(statusUpdateId);
};

// Delete a status update
exports.deleteStatusUpdate = async (statusUpdateId) => {
    return await statusUpdates.deleteById(statusUpdateId);
};

// Get status updates from an object
exports.getStatusUpdatesFromObject = async (filters) => {
    const query = {};
    
    if (filters.parent) {
        query["parent.gid"] = filters.parent;
    }
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    const cursor = statusUpdates.raw().find(query).sort({ createdAt: -1 }).limit(limit).skip(offset);
    return (await cursor.toArray()).map(doc => ({
        ...doc,
        gid: doc._id?.toString()
    }));
};

// Create a status update
exports.createStatusUpdate = async (statusUpdateData) => {
    return await statusUpdates.insert(statusUpdateData);
};

