const express = require("express");
const router = express.Router();
const membershipController = require("../controllers/membershipController");

router.get("/:membership_gid", membershipController.getWorkspaceMembership);

module.exports = router;

