const express = require("express");
const router = express.Router();
const workspaceController = require("../controllers/workspaceController");
const projectController = require("../controllers/projectController");
const teamController = require("../controllers/teamController");
const tagController = require("../controllers/tagController");
const customFieldController = require("../controllers/customFieldController");
const userController = require("../controllers/userController");
const taskController = require("../controllers/taskController");
const membershipController = require("../controllers/membershipController");

// Workspace operations
router.get("/", workspaceController.getWorkspaces);
router.get("/:workspace_gid", workspaceController.getWorkspace);
router.put("/:workspace_gid", workspaceController.updateWorkspace);
router.post("/", workspaceController.createWorkspace);
router.post("/:workspace_gid/addUser", workspaceController.addUser);
router.post("/:workspace_gid/removeUser", workspaceController.removeUser);

// Projects in workspace
router.get("/:workspace_gid/projects", projectController.getProjectsInWorkspace);
router.post("/:workspace_gid/projects", projectController.createProjectInWorkspace);

// Teams in workspace
router.get("/:workspace_gid/teams", teamController.getTeamsInWorkspace);
router.post("/:workspace_gid/teams", teamController.createTeamInWorkspace);

// Tags in workspace
router.get("/:workspace_gid/tags", tagController.getTagsInWorkspace);
router.post("/:workspace_gid/tags", tagController.createTagInWorkspace);

// Custom fields in workspace
router.get("/:workspace_gid/custom_fields", customFieldController.getWorkspaceCustomFields);

// Users in workspace
router.get("/:workspace_gid/users", userController.getUsersInWorkspace);
router.get("/:workspace_gid/users/:user_gid", userController.getUserInWorkspace);
router.put("/:workspace_gid/users/:user_gid", userController.updateUserInWorkspace);

// Search tasks in workspace
router.get("/:workspace_gid/tasks/search", taskController.searchTasksInWorkspace);

// Workspace memberships
router.get("/:workspace_gid/workspace_memberships", membershipController.getWorkspaceMembershipsForWorkspace);

module.exports = router;
