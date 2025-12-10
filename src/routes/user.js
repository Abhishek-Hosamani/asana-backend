const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const teamController = require("../controllers/teamController");
const membershipController = require("../controllers/membershipController");
const userTaskListController = require("../controllers/userTaskListController");

// User operations
router.get("/", userController.getUsers);
router.get("/:user_gid", userController.getUser);
router.put("/:user_gid", userController.updateUser);
router.get("/:user_gid/favorites", userController.getFavorites);

// User teams
router.get("/:user_gid/teams", teamController.getTeamsForUser);

// User memberships
router.get("/:user_gid/team_memberships", membershipController.getMembershipsFromUser);
router.get("/:user_gid/workspace_memberships", membershipController.getWorkspaceMembershipsForUser);

// User task list
router.get("/:user_gid/user_task_list", userTaskListController.getUsersTaskList);

module.exports = router;
