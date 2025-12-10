const projectBriefService = require("../services/projectBriefService");

// Get a project brief
exports.getProjectBrief = async (req, res) => {
    try {
        const brief = await projectBriefService.getProjectBriefById(req.params.project_brief_gid);
        if (!brief) {
            return res.status(404).json({ errors: [{ message: "Project brief not found" }] });
        }
        res.status(200).json({ data: brief });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Update a project brief
exports.updateProjectBrief = async (req, res) => {
    try {
        const brief = await projectBriefService.updateProjectBrief(req.params.project_brief_gid, req.body);
        if (!brief) {
            return res.status(404).json({ errors: [{ message: "Project brief not found" }] });
        }
        res.status(200).json({ data: brief });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Delete a project brief
exports.deleteProjectBrief = async (req, res) => {
    try {
        const result = await projectBriefService.deleteProjectBrief(req.params.project_brief_gid);
        if (!result) {
            return res.status(404).json({ errors: [{ message: "Project brief not found" }] });
        }
        res.status(200).json({ data: {} });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Create a project brief
exports.createProjectBrief = async (req, res) => {
    try {
        const brief = await projectBriefService.createProjectBrief(req.params.project_gid, req.body);
        res.status(201).json({ data: brief });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

