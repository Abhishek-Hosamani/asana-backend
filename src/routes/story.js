const express = require("express");
const router = express.Router();
const storyController = require("../controllers/storyController");

// Story operations
router.get("/:story_gid", storyController.getStory);
router.put("/:story_gid", storyController.updateStory);
router.delete("/:story_gid", storyController.deleteStory);

module.exports = router;

