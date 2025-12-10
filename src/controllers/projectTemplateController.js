const projectTemplateService = require("../services/projectTemplateService");

// Get a project template
exports.getProjectTemplate = async (req, res) => {
    try {
        const template = await projectTemplateService.getProjectTemplateById(req.params.project_template_gid);
        if (!template) {
            return res.status(404).json({ errors: [{ message: "Project template not found" }] });
        }
        res.status(200).json({ data: template });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Delete a project template
exports.deleteProjectTemplate = async (req, res) => {
    try {
        const result = await projectTemplateService.deleteProjectTemplate(req.params.project_template_gid);
        if (!result) {
            return res.status(404).json({ errors: [{ message: "Project template not found" }] });
        }
        res.status(200).json({ data: {} });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get multiple project templates
exports.getProjectTemplates = async (req, res) => {
    try {
        const templates = await projectTemplateService.getProjectTemplates(req.query);
        res.status(200).json({ data: templates });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get a team's project templates
exports.getTeamProjectTemplates = async (req, res) => {
    try {
        const templates = await projectTemplateService.getTeamProjectTemplates(req.params.team_gid, req.query);
        res.status(200).json({ data: templates });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Instantiate a project from a project template
exports.instantiateProjectTemplate = async (req, res) => {
    try {
        const project = await projectTemplateService.instantiateProjectTemplate(req.params.project_template_gid, req.body);
        res.status(201).json({ data: project });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

