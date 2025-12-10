const express = require("express");
const router = express.Router();
const auditLogController = require("../controllers/auditLogController");

// Audit log operations
router.get("/", auditLogController.getAuditLogEvents);

module.exports = router;

