const timeTrackingService = require("../services/timeTrackingService");

// Get time tracking entries for a task
exports.getTimeTrackingEntriesForTask = async (req, res) => {
    try {
        const entries = await timeTrackingService.getTimeTrackingEntriesForTask(req.params.task_gid, req.query);
        res.status(200).json({ data: entries });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Create a time tracking entry
exports.createTimeTrackingEntry = async (req, res) => {
    try {
        const entry = await timeTrackingService.createTimeTrackingEntry(req.params.task_gid, req.body);
        res.status(201).json({ data: entry });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get a time tracking entry
exports.getTimeTrackingEntry = async (req, res) => {
    try {
        const entry = await timeTrackingService.getTimeTrackingEntryById(req.params.time_tracking_entry_gid);
        if (!entry) {
            return res.status(404).json({ errors: [{ message: "Time tracking entry not found" }] });
        }
        res.status(200).json({ data: entry });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Update a time tracking entry
exports.updateTimeTrackingEntry = async (req, res) => {
    try {
        const entry = await timeTrackingService.updateTimeTrackingEntry(req.params.time_tracking_entry_gid, req.body);
        if (!entry) {
            return res.status(404).json({ errors: [{ message: "Time tracking entry not found" }] });
        }
        res.status(200).json({ data: entry });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Delete a time tracking entry
exports.deleteTimeTrackingEntry = async (req, res) => {
    try {
        const result = await timeTrackingService.deleteTimeTrackingEntry(req.params.time_tracking_entry_gid);
        if (!result) {
            return res.status(404).json({ errors: [{ message: "Time tracking entry not found" }] });
        }
        res.status(200).json({ data: {} });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get multiple time tracking entries
exports.getTimeTrackingEntries = async (req, res) => {
    try {
        const entries = await timeTrackingService.getTimeTrackingEntries(req.query);
        res.status(200).json({ data: entries });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

