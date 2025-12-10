const express = require("express");
const router = express.Router();
const customFieldController = require("../controllers/customFieldController");

// Custom field operations
router.post("/", customFieldController.createCustomField);
router.get("/:custom_field_gid", customFieldController.getCustomField);
router.put("/:custom_field_gid", customFieldController.updateCustomField);
router.delete("/:custom_field_gid", customFieldController.deleteCustomField);

module.exports = router;

