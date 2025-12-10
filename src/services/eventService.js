const { wrapCollection } = require("../utils/collectionWrapper");

const events = wrapCollection("events");

exports.getEvents = async (filters) => {
    const query = {};
    
    if (filters.resource) {
        query["resource.gid"] = filters.resource;
    }
    if (filters.sync) {
        // Token-based sync for long polling
        query.created_at = { $gte: new Date(filters.sync) };
    }
    
    const limit = parseInt(filters.limit) || 50;
    
    const cursor = events.raw().find(query).sort({ created_at: 1 }).limit(limit);
    return (await cursor.toArray()).map(doc => ({
        ...doc,
        gid: doc._id?.toString()
    }));
};

exports.createEvent = async (eventData) => {
    return await events.insert(eventData);
};

