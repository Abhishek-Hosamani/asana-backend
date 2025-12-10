const timePeriodService = require("../services/timePeriodService");

// Get a time period
exports.getTimePeriod = async (req, res) => {
    try {
        const timePeriod = await timePeriodService.getTimePeriodById(req.params.time_period_gid);
        if (!timePeriod) {
            return res.status(404).json({ errors: [{ message: "Time period not found" }] });
        }
        res.status(200).json({ data: timePeriod });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get time periods
exports.getTimePeriods = async (req, res) => {
    try {
        const timePeriods = await timePeriodService.getTimePeriods(req.query);
        res.status(200).json({ data: timePeriods });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

