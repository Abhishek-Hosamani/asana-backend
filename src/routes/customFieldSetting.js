const express = require("express");
const router = express.Router();
const customFieldSettingController = require("../controllers/customFieldSettingController");

router.get("/projects/:project_gid/custom_field_settings", customFieldSettingController.getProjectCustomFields);
router.get("/portfolios/:portfolio_gid/custom_field_settings", customFieldSettingController.getPortfolioCustomFields);
router.get("/teams/:team_gid/custom_field_settings", customFieldSettingController.getTeamCustomFields);
router.get("/goals/:goal_gid/custom_field_settings", customFieldSettingController.getGoalCustomFields);

module.exports = router;

