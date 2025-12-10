const express = require("express");
const router = express.Router();
const exportController = require("../controllers/exportController");

// Export operations
router.post("/graph", exportController.initiateGraphExport);
router.post("/resource", exportController.initiateResourceExport);
router.get("/:export_gid", exportController.getExport);

module.exports = router;

