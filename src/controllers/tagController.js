const tagService = require("../services/tagService");

// Get multiple tags
exports.getTags = async (req, res) => {
    try {
        const tags = await tagService.getTags(req.query);
        res.status(200).json({ data: tags });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Create a tag
exports.createTag = async (req, res) => {
    try {
        const tag = await tagService.createTag(req.body);
        res.status(201).json({ data: tag });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get a tag
exports.getTag = async (req, res) => {
    try {
        const tag = await tagService.getTagById(req.params.tag_gid);
        if (!tag) {
            return res.status(404).json({ errors: [{ message: "Tag not found" }] });
        }
        res.status(200).json({ data: tag });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Update a tag
exports.updateTag = async (req, res) => {
    try {
        const tag = await tagService.updateTag(req.params.tag_gid, req.body);
        if (!tag) {
            return res.status(404).json({ errors: [{ message: "Tag not found" }] });
        }
        res.status(200).json({ data: tag });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Delete a tag
exports.deleteTag = async (req, res) => {
    try {
        const result = await tagService.deleteTag(req.params.tag_gid);
        if (!result) {
            return res.status(404).json({ errors: [{ message: "Tag not found" }] });
        }
        res.status(200).json({ data: {} });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get tags in workspace
exports.getTagsInWorkspace = async (req, res) => {
    try {
        const tags = await tagService.getTagsInWorkspace(req.params.workspace_gid, req.query);
        res.status(200).json({ data: tags });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Create tag in workspace
exports.createTagInWorkspace = async (req, res) => {
    try {
        const tag = await tagService.createTagInWorkspace(req.params.workspace_gid, req.body);
        res.status(201).json({ data: tag });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

