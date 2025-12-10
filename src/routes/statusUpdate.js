const express = require("express");
const router = express.Router();
const statusUpdateController = require("../controllers/statusUpdateController");

// Status update operations
router.get("/", statusUpdateController.getStatusUpdatesFromObject);
router.post("/", statusUpdateController.createStatusUpdate);
router.get("/:status_update_gid", statusUpdateController.getStatusUpdate);
router.delete("/:status_update_gid", statusUpdateController.deleteStatusUpdate);

module.exports = router;

