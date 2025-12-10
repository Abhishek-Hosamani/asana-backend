const express = require("express");
const router = express.Router();
const membershipController = require("../controllers/membershipController");

router.get("/", membershipController.getPortfolioMemberships);
router.get("/:membership_gid", membershipController.getPortfolioMembership);

module.exports = router;

