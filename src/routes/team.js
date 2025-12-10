const express = require("express");
const router = express.Router();
const teamController = require("../controllers/teamController");
const projectController = require("../controllers/projectController");
const projectTemplateController = require("../controllers/projectTemplateController");
const userController = require("../controllers/userController");
const membershipController = require("../controllers/membershipController");

// Team operations
router.post("/", teamController.createTeam);
router.get("/:team_gid", teamController.getTeam);
router.put("/:team_gid", teamController.updateTeam);
router.post("/:team_gid/addUser", teamController.addUser);
router.post("/:team_gid/removeUser", teamController.removeUser);

// Projects in team
router.get("/:team_gid/projects", projectController.getProjectsInTeam);
router.post("/:team_gid/projects", projectController.createProjectInTeam);

// Users in team
router.get("/:team_gid/users", userController.getUsersInTeam);

// Team memberships
router.get("/:team_gid/team_memberships", membershipController.getMembershipsFromTeam);

// Project templates in team
router.get("/:team_gid/project_templates", projectTemplateController.getTeamProjectTemplates);

module.exports = router;
