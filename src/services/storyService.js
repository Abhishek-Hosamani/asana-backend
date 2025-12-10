const { wrapCollection } = require("../utils/collectionWrapper");

const stories = wrapCollection("stories");
const tasks = wrapCollection("tasks");

// Get story by ID
exports.getStoryById = async (storyId) => {
    return await stories.findById(storyId);
};

// Update a story
exports.updateStory = async (storyId, updateData) => {
    return await stories.updateById(storyId, updateData);
};

// Delete a story
exports.deleteStory = async (storyId) => {
    return await stories.deleteById(storyId);
};

// Get stories from task
exports.getStoriesFromTask = async (taskId, filters) => {
    const query = { "target.gid": taskId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    const cursor = stories.raw().find(query).sort({ createdAt: -1 }).limit(limit).skip(offset);
    return (await cursor.toArray()).map(doc => ({
        ...doc,
        gid: doc._id?.toString()
    }));
};

// Create story on task
exports.createStoryOnTask = async (taskId, storyData) => {
    const task = await tasks.findById(taskId);
    if (!task) {
        throw new Error("Task not found");
    }
    
    storyData.target = {
        gid: task.gid,
        resource_type: "task",
        name: task.name
    };
    
    return await stories.insert(storyData);
};

