const projectStatusService = require("../services/projectStatusService");

exports.getProjectStatus = async (req, res) => {
    try {
        const status = await projectStatusService.getProjectStatusById(req.params.project_status_gid);
        if (!status) {
            return res.status(404).json({ errors: [{ message: "Project status not found" }] });
        }
        res.status(200).json({ data: status });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.deleteProjectStatus = async (req, res) => {
    try {
        const result = await projectStatusService.deleteProjectStatus(req.params.project_status_gid);
        if (!result) {
            return res.status(404).json({ errors: [{ message: "Project status not found" }] });
        }
        res.status(200).json({ data: {} });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.getStatusesFromProject = async (req, res) => {
    try {
        const statuses = await projectStatusService.getStatusesFromProject(req.params.project_gid, req.query);
        res.status(200).json({ data: statuses });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.createProjectStatus = async (req, res) => {
    try {
        const status = await projectStatusService.createProjectStatus(req.params.project_gid, req.body);
        res.status(201).json({ data: status });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

