const express = require("express");
const router = express.Router();
const membershipController = require("../controllers/membershipController");

// General memberships
router.get("/", membershipController.getMemberships);
router.post("/", membershipController.createMembership);
router.get("/:membership_gid", membershipController.getMembership);
router.put("/:membership_gid", membershipController.updateMembership);
router.delete("/:membership_gid", membershipController.deleteMembership);

module.exports = router;

