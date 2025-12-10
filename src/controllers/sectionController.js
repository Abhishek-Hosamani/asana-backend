const sectionService = require("../services/sectionService");

// Get a section
exports.getSection = async (req, res) => {
    try {
        const section = await sectionService.getSectionById(req.params.section_gid);
        if (!section) {
            return res.status(404).json({ errors: [{ message: "Section not found" }] });
        }
        res.status(200).json({ data: section });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Update a section
exports.updateSection = async (req, res) => {
    try {
        const section = await sectionService.updateSection(req.params.section_gid, req.body);
        if (!section) {
            return res.status(404).json({ errors: [{ message: "Section not found" }] });
        }
        res.status(200).json({ data: section });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Delete a section
exports.deleteSection = async (req, res) => {
    try {
        const result = await sectionService.deleteSection(req.params.section_gid);
        if (!result) {
            return res.status(404).json({ errors: [{ message: "Section not found" }] });
        }
        res.status(200).json({ data: {} });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get sections in a project
exports.getSectionsInProject = async (req, res) => {
    try {
        const sections = await sectionService.getSectionsInProject(req.params.project_gid, req.query);
        res.status(200).json({ data: sections });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Create a section in a project
exports.createSectionInProject = async (req, res) => {
    try {
        const section = await sectionService.createSectionInProject(req.params.project_gid, req.body);
        res.status(201).json({ data: section });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Add task to section
exports.addTask = async (req, res) => {
    try {
        const result = await sectionService.addTask(req.params.section_gid, req.body);
        res.status(200).json({ data: result });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Move or insert sections
exports.insertSection = async (req, res) => {
    try {
        const result = await sectionService.insertSection(req.params.section_gid, req.body);
        res.status(200).json({ data: result });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

