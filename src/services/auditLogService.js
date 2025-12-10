const { formatDocument } = require("../config/mongoConfig");
const { wrapCollection } = require("../utils/collectionWrapper");

const auditLogEvents = wrapCollection("auditlogevents");

// Get audit log events with filters
exports.getAuditLogEvents = async (filters) => {
    const query = {};
    
    if (filters.workspace) {
        query["workspace.gid"] = filters.workspace;
    }
    if (filters.start_at) {
        query.created_at = { $gte: new Date(filters.start_at) };
    }
    if (filters.end_at) {
        query.created_at = { ...query.created_at, $lte: new Date(filters.end_at) };
    }
    if (filters.event_type) {
        query.event_type = filters.event_type;
    }
    if (filters.event_category) {
        query.event_category = filters.event_category;
    }
    if (filters.actor_type) {
        query["actor.resource_type"] = filters.actor_type;
    }
    if (filters.actor_gid) {
        query["actor.gid"] = filters.actor_gid;
    }
    if (filters.resource_gid) {
        query["resource.gid"] = filters.resource_gid;
    }
    
    const limit = parseInt(filters.limit) || 100;
    const offset = parseInt(filters.offset) || 0;
    
    const cursor = auditLogEvents
        .raw()
        .find(query)
        .sort({ created_at: -1 })
        .limit(limit)
        .skip(offset);

    const events = await cursor.toArray();
    return events.map(formatDocument);
};

// Create audit log event (internal use)
exports.createAuditLogEvent = async (eventData) => {
    return await auditLogEvents.insert(eventData);
};

