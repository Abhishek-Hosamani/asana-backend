const exportService = require("../services/exportService");

// Initiate a graph export
exports.initiateGraphExport = async (req, res) => {
    try {
        const exportRecord = await exportService.initiateGraphExport(req.body);
        res.status(201).json({ data: exportRecord });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Initiate a resource export
exports.initiateResourceExport = async (req, res) => {
    try {
        const exportRecord = await exportService.initiateResourceExport(req.body);
        res.status(201).json({ data: exportRecord });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get export status
exports.getExport = async (req, res) => {
    try {
        const exportRecord = await exportService.getExportById(req.params.export_gid);
        if (!exportRecord) {
            return res.status(404).json({ errors: [{ message: "Export not found" }] });
        }
        res.status(200).json({ data: exportRecord });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

