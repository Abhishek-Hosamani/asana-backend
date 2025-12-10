const { wrapCollection } = require("../utils/collectionWrapper");

const timeTrackingEntries = wrapCollection("timetrackingentries");
const tasks = wrapCollection("tasks");

// Get time tracking entries for a task
exports.getTimeTrackingEntriesForTask = async (taskId, filters) => {
    const query = { "task.gid": taskId };
    
    const limit = parseInt(filters.limit) || 50;
    const offset = parseInt(filters.offset) || 0;
    
    const cursor = timeTrackingEntries.raw().find(query).sort({ entered_on: -1 }).limit(limit).skip(offset);
    return (await cursor.toArray()).map(doc => ({
        ...doc,
        gid: doc._id?.toString()
    }));
};

// Create a time tracking entry
exports.createTimeTrackingEntry = async (taskId, entryData) => {
    const task = await tasks.findById(taskId);
    if (!task) {
        throw new Error("Task not found");
    }
    
    entryData.task = {
        gid: task.gid,
        resource_type: "task",
        name: task.name
    };
    
    return await timeTrackingEntries.insert(entryData);
};

// Get a time tracking entry by ID
exports.getTimeTrackingEntryById = async (entryId) => {
    return await timeTrackingEntries.findById(entryId);
};

// Update a time tracking entry
exports.updateTimeTrackingEntry = async (entryId, updateData) => {
    return await timeTrackingEntries.updateById(entryId, updateData);
};

// Delete a time tracking entry
exports.deleteTimeTrackingEntry = async (entryId) => {
    return await timeTrackingEntries.deleteById(entryId);
};

// Get multiple time tracking entries
exports.getTimeTrackingEntries = async (filters) => {
    const query = {};
    
    if (filters.workspace) {
        query["workspace.gid"] = filters.workspace;
    }
    if (filters.task) {
        query["task.gid"] = filters.task;
    }
    
    const limit = parseInt(filters.limit) || 50;
    const offset = parseInt(filters.offset) || 0;
    
    const cursor = timeTrackingEntries.raw().find(query).sort({ entered_on: -1 }).limit(limit).skip(offset);
    return (await cursor.toArray()).map(doc => ({
        ...doc,
        gid: doc._id?.toString()
    }));
};

