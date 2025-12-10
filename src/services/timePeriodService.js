const { wrapCollection } = require("../utils/collectionWrapper");

const timePeriods = wrapCollection("timeperiods");

// Get a time period by ID
exports.getTimePeriodById = async (timePeriodId) => {
    return await timePeriods.findById(timePeriodId);
};

// Get time periods with filters
exports.getTimePeriods = async (filters) => {
    const query = {};
    
    if (filters.workspace) {
        query["workspace.gid"] = filters.workspace;
    }
    if (filters.start_on) {
        query.start_on = { $gte: new Date(filters.start_on) };
    }
    if (filters.end_on) {
        query.end_on = { $lte: new Date(filters.end_on) };
    }
    
    const limit = parseInt(filters.limit) || 50;
    const offset = parseInt(filters.offset) || 0;
    
    const cursor = timePeriods.raw().find(query).sort({ start_on: 1 }).limit(limit).skip(offset);
    return (await cursor.toArray()).map(doc => ({
        ...doc,
        gid: doc._id?.toString()
    }));
};

