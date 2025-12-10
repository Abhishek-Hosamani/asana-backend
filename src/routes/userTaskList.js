const express = require("express");
const router = express.Router();
const userTaskListController = require("../controllers/userTaskListController");

// User task list operations
router.get("/:user_task_list_gid", userTaskListController.getUserTaskList);

module.exports = router;

