const express = require("express");
const router = express.Router();
const projectController = require("../controllers/projectController");
const taskController = require("../controllers/taskController");
const sectionController = require("../controllers/sectionController");
const projectStatusController = require("../controllers/projectStatusController");
const membershipController = require("../controllers/membershipController");
const projectBriefController = require("../controllers/projectBriefController");

// Project CRUD operations
router.get("/", projectController.getProjects);
router.post("/", projectController.createProject);
router.get("/:project_gid", projectController.getProject);
router.put("/:project_gid", projectController.updateProject);
router.delete("/:project_gid", projectController.deleteProject);

// Project operations
router.post("/:project_gid/duplicate", projectController.duplicateProject);
router.get("/:project_gid/task_counts", projectController.getTaskCount);
router.post("/:project_gid/saveAsTemplate", projectController.saveAsTemplate);

// Custom fields
router.post("/:project_gid/addCustomFieldSetting", projectController.addCustomField);
router.post("/:project_gid/removeCustomFieldSetting", projectController.removeCustomField);

// Members
router.post("/:project_gid/addMembers", projectController.addUsers);
router.post("/:project_gid/removeMembers", projectController.removeUsers);

// Followers
router.post("/:project_gid/addFollowers", projectController.addFollowers);
router.post("/:project_gid/removeFollowers", projectController.removeFollowers);

// Tasks in project
router.get("/:project_gid/tasks", taskController.getTasksFromProject);

// Sections in project
router.get("/:project_gid/sections", sectionController.getSectionsInProject);
router.post("/:project_gid/sections", sectionController.createSectionInProject);

// Project statuses
router.get("/:project_gid/project_statuses", projectStatusController.getStatusesFromProject);
router.post("/:project_gid/project_statuses", projectStatusController.createProjectStatus);

// Project memberships
router.get("/:project_gid/project_memberships", membershipController.getMembershipsFromProject);

// Project briefs
router.post("/:project_gid/project_briefs", projectBriefController.createProjectBrief);

module.exports = router;
