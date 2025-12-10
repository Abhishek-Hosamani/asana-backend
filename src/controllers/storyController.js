const storyService = require("../services/storyService");

// Get a story
exports.getStory = async (req, res) => {
    try {
        const story = await storyService.getStoryById(req.params.story_gid);
        if (!story) {
            return res.status(404).json({ errors: [{ message: "Story not found" }] });
        }
        res.status(200).json({ data: story });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Update a story
exports.updateStory = async (req, res) => {
    try {
        const story = await storyService.updateStory(req.params.story_gid, req.body);
        if (!story) {
            return res.status(404).json({ errors: [{ message: "Story not found" }] });
        }
        res.status(200).json({ data: story });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Delete a story
exports.deleteStory = async (req, res) => {
    try {
        const result = await storyService.deleteStory(req.params.story_gid);
        if (!result) {
            return res.status(404).json({ errors: [{ message: "Story not found" }] });
        }
        res.status(200).json({ data: {} });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get stories from task
exports.getStoriesFromTask = async (req, res) => {
    try {
        const stories = await storyService.getStoriesFromTask(req.params.task_gid, req.query);
        res.status(200).json({ data: stories });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Create story on task
exports.createStoryOnTask = async (req, res) => {
    try {
        const story = await storyService.createStoryOnTask(req.params.task_gid, req.body);
        res.status(201).json({ data: story });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

