const express = require("express");
const router = express.Router();
const ruleController = require("../controllers/ruleController");

// Rule operations
router.post("/:rule_gid/trigger", ruleController.triggerRule);

module.exports = router;

