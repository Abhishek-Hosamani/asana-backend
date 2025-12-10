const express = require("express");
const router = express.Router();
const organizationExportController = require("../controllers/organizationExportController");

// Organization export operations
router.post("/", organizationExportController.createOrganizationExport);
router.get("/:organization_export_gid", organizationExportController.getOrganizationExport);

module.exports = router;

