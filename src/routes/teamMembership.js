const express = require("express");
const router = express.Router();
const membershipController = require("../controllers/membershipController");

router.get("/", membershipController.getTeamMemberships);
router.get("/:membership_gid", membershipController.getTeamMembership);

module.exports = router;

