const express = require("express");
const router = express.Router();
const goalController = require("../controllers/goalController");

// Goal operations
router.get("/", goalController.getGoals);
router.post("/", goalController.createGoal);
router.get("/:goal_gid", goalController.getGoal);
router.put("/:goal_gid", goalController.updateGoal);
router.delete("/:goal_gid", goalController.deleteGoal);

// Goal metrics
router.post("/:goal_gid/metric", goalController.createGoalMetric);
router.put("/:goal_gid/metric", goalController.updateGoalMetric);

// Collaborators
router.post("/:goal_gid/addCollaborator", goalController.addCollaborator);
router.post("/:goal_gid/removeCollaborator", goalController.removeCollaborator);

// Parent goals
router.get("/:goal_gid/parentGoals", goalController.getParentGoals);

// Supporting relationships
router.post("/:goal_gid/addSupportingRelationship", goalController.addSupportingRelationship);
router.post("/:goal_gid/removeSupportingRelationship", goalController.removeSupportingRelationship);

// Custom fields
router.post("/:goal_gid/addCustomField", goalController.addCustomField);
router.post("/:goal_gid/removeCustomField", goalController.removeCustomField);

module.exports = router;

