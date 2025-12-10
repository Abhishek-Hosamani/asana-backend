const express = require("express");
const router = express.Router();
const goalRelationshipController = require("../controllers/goalRelationshipController");

// Goal relationship operations
router.get("/:goal_relationship_gid", goalRelationshipController.getGoalRelationship);
router.put("/:goal_relationship_gid", goalRelationshipController.updateGoalRelationship);
router.get("/", goalRelationshipController.getGoalRelationships);
router.post("/", goalRelationshipController.addSupportingRelationship);
router.delete("/:goal_relationship_gid", goalRelationshipController.removeSupportingRelationship);

module.exports = router;

