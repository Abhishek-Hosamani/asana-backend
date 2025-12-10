const express = require("express");
const router = express.Router();
const projectStatusController = require("../controllers/projectStatusController");

router.get("/:project_status_gid", projectStatusController.getProjectStatus);
router.delete("/:project_status_gid", projectStatusController.deleteProjectStatus);

module.exports = router;

