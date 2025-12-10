const express = require("express");
const router = express.Router();
const timeTrackingController = require("../controllers/timeTrackingController");

// Time tracking entry operations
router.get("/", timeTrackingController.getTimeTrackingEntries);
router.get("/:time_tracking_entry_gid", timeTrackingController.getTimeTrackingEntry);
router.put("/:time_tracking_entry_gid", timeTrackingController.updateTimeTrackingEntry);
router.delete("/:time_tracking_entry_gid", timeTrackingController.deleteTimeTrackingEntry);

module.exports = router;

