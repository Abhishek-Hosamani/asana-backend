const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");
const storyController = require("../controllers/storyController");
const timeTrackingController = require("../controllers/timeTrackingController");

// Task CRUD operations
router.get("/", taskController.getTasks);
router.post("/", taskController.createTask);
router.get("/:task_gid", taskController.getTask);
router.put("/:task_gid", taskController.updateTask);
router.delete("/:task_gid", taskController.deleteTask);

// Task operations
router.post("/:task_gid/duplicate", taskController.duplicateTask);
router.post("/:task_gid/setParent", taskController.setParent);

// Subtasks
router.get("/:task_gid/subtasks", taskController.getSubtasks);
router.post("/:task_gid/subtasks", taskController.createSubtask);

// Dependencies
router.get("/:task_gid/dependencies", taskController.getDependencies);
router.post("/:task_gid/dependencies", taskController.setDependencies);
router.post("/:task_gid/dependencies/unlink", taskController.unlinkDependencies);

// Dependents
router.get("/:task_gid/dependents", taskController.getDependents);
router.post("/:task_gid/dependents", taskController.setDependents);
router.post("/:task_gid/dependents/unlink", taskController.unlinkDependents);

// Projects
router.post("/:task_gid/addProject", taskController.addProject);
router.post("/:task_gid/removeProject", taskController.removeProject);

// Tags
router.get("/:task_gid/tags", taskController.getTags);
router.post("/:task_gid/addTag", taskController.addTag);
router.post("/:task_gid/removeTag", taskController.removeTag);

// Followers
router.post("/:task_gid/addFollowers", taskController.addFollowers);
router.post("/:task_gid/removeFollowers", taskController.removeFollowers);

// Stories
router.get("/:task_gid/stories", storyController.getStoriesFromTask);
router.post("/:task_gid/stories", storyController.createStoryOnTask);

// Time tracking entries
router.get("/:task_gid/time_tracking_entries", timeTrackingController.getTimeTrackingEntriesForTask);
router.post("/:task_gid/time_tracking_entries", timeTrackingController.createTimeTrackingEntry);

module.exports = router;
