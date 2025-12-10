const customFieldSettingService = require("../services/customFieldSettingService");

exports.getProjectCustomFields = async (req, res) => {
    try {
        const settings = await customFieldSettingService.getProjectCustomFields(req.params.project_gid, req.query);
        res.status(200).json({ data: settings });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.getPortfolioCustomFields = async (req, res) => {
    try {
        const settings = await customFieldSettingService.getPortfolioCustomFields(req.params.portfolio_gid, req.query);
        res.status(200).json({ data: settings });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.getTeamCustomFields = async (req, res) => {
    try {
        const settings = await customFieldSettingService.getTeamCustomFields(req.params.team_gid, req.query);
        res.status(200).json({ data: settings });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.getGoalCustomFields = async (req, res) => {
    try {
        const settings = await customFieldSettingService.getGoalCustomFields(req.params.goal_gid, req.query);
        res.status(200).json({ data: settings });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

