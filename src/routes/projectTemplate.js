const express = require("express");
const router = express.Router();
const projectTemplateController = require("../controllers/projectTemplateController");

// Project template operations
router.get("/", projectTemplateController.getProjectTemplates);
router.get("/:project_template_gid", projectTemplateController.getProjectTemplate);
router.delete("/:project_template_gid", projectTemplateController.deleteProjectTemplate);
router.post("/:project_template_gid/instantiateProject", projectTemplateController.instantiateProjectTemplate);

module.exports = router;

