const express = require("express");
const router = express.Router();
const timePeriodController = require("../controllers/timePeriodController");

// Time period operations
router.get("/", timePeriodController.getTimePeriods);
router.get("/:time_period_gid", timePeriodController.getTimePeriod);

module.exports = router;

