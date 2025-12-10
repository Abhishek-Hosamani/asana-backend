const express = require("express");
const router = express.Router();
const projectBriefController = require("../controllers/projectBriefController");

// Project brief operations
router.get("/:project_brief_gid", projectBriefController.getProjectBrief);
router.put("/:project_brief_gid", projectBriefController.updateProjectBrief);
router.delete("/:project_brief_gid", projectBriefController.deleteProjectBrief);

module.exports = router;

