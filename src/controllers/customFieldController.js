const customFieldService = require("../services/customFieldService");

// Create a custom field
exports.createCustomField = async (req, res) => {
    try {
        const customField = await customFieldService.createCustomField(req.body);
        res.status(201).json({ data: customField });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get a custom field
exports.getCustomField = async (req, res) => {
    try {
        const customField = await customFieldService.getCustomFieldById(req.params.custom_field_gid);
        if (!customField) {
            return res.status(404).json({ errors: [{ message: "Custom field not found" }] });
        }
        res.status(200).json({ data: customField });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Update a custom field
exports.updateCustomField = async (req, res) => {
    try {
        const customField = await customFieldService.updateCustomField(req.params.custom_field_gid, req.body);
        if (!customField) {
            return res.status(404).json({ errors: [{ message: "Custom field not found" }] });
        }
        res.status(200).json({ data: customField });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Delete a custom field
exports.deleteCustomField = async (req, res) => {
    try {
        const result = await customFieldService.deleteCustomField(req.params.custom_field_gid);
        if (!result) {
            return res.status(404).json({ errors: [{ message: "Custom field not found" }] });
        }
        res.status(200).json({ data: {} });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get workspace's custom fields
exports.getWorkspaceCustomFields = async (req, res) => {
    try {
        const customFields = await customFieldService.getWorkspaceCustomFields(req.params.workspace_gid, req.query);
        res.status(200).json({ data: customFields });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

