const express = require("express");
const router = express.Router();
const reactionController = require("../controllers/reactionController");

router.get("/", reactionController.getReactions);

module.exports = router;

