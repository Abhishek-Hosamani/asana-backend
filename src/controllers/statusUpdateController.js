const statusUpdateService = require("../services/statusUpdateService");

// Get a status update
exports.getStatusUpdate = async (req, res) => {
    try {
        const statusUpdate = await statusUpdateService.getStatusUpdateById(req.params.status_update_gid);
        if (!statusUpdate) {
            return res.status(404).json({ errors: [{ message: "Status update not found" }] });
        }
        res.status(200).json({ data: statusUpdate });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Delete a status update
exports.deleteStatusUpdate = async (req, res) => {
    try {
        const result = await statusUpdateService.deleteStatusUpdate(req.params.status_update_gid);
        if (!result) {
            return res.status(404).json({ errors: [{ message: "Status update not found" }] });
        }
        res.status(200).json({ data: {} });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get status updates from an object
exports.getStatusUpdatesFromObject = async (req, res) => {
    try {
        const statusUpdates = await statusUpdateService.getStatusUpdatesFromObject(req.query);
        res.status(200).json({ data: statusUpdates });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Create a status update
exports.createStatusUpdate = async (req, res) => {
    try {
        const statusUpdate = await statusUpdateService.createStatusUpdate(req.body);
        res.status(201).json({ data: statusUpdate });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

