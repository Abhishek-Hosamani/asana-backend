const express = require("express");
const router = express.Router();
const sectionController = require("../controllers/sectionController");
const taskController = require("../controllers/taskController");

// Section operations
router.get("/:section_gid", sectionController.getSection);
router.put("/:section_gid", sectionController.updateSection);
router.delete("/:section_gid", sectionController.deleteSection);
router.post("/:section_gid/addTask", sectionController.addTask);
router.post("/:section_gid/insert", sectionController.insertSection);

// Tasks in section
router.get("/:section_gid/tasks", taskController.getTasksFromSection);

module.exports = router;
