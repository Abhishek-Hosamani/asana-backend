const express = require("express");
const router = express.Router();
const tagController = require("../controllers/tagController");
const taskController = require("../controllers/taskController");

// Tag operations
router.get("/", tagController.getTags);
router.post("/", tagController.createTag);
router.get("/:tag_gid", tagController.getTag);
router.put("/:tag_gid", tagController.updateTag);
router.delete("/:tag_gid", tagController.deleteTag);

// Tasks with tag
router.get("/:tag_gid/tasks", taskController.getTasksFromTag);

module.exports = router;
