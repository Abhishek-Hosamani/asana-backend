const organizationExportService = require("../services/organizationExportService");

// Create an organization export request
exports.createOrganizationExport = async (req, res) => {
    try {
        const exportRecord = await organizationExportService.createOrganizationExport(req.body);
        res.status(201).json({ data: exportRecord });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get details on an org export request
exports.getOrganizationExport = async (req, res) => {
    try {
        const exportRecord = await organizationExportService.getOrganizationExportById(req.params.organization_export_gid);
        if (!exportRecord) {
            return res.status(404).json({ errors: [{ message: "Organization export not found" }] });
        }
        res.status(200).json({ data: exportRecord });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

