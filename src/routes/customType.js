const express = require("express");
const router = express.Router();
const customTypeController = require("../controllers/customTypeController");

// Custom type operations
router.get("/", customTypeController.getCustomTypes);
router.get("/:custom_type_gid", customTypeController.getCustomType);

module.exports = router;

