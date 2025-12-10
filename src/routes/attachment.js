const express = require("express");
const router = express.Router();
const attachmentController = require("../controllers/attachmentController");

// Attachment operations
router.get("/", attachmentController.getAttachmentsFromObject);
router.post("/", attachmentController.uploadAttachment);
router.get("/:attachment_gid", attachmentController.getAttachment);
router.delete("/:attachment_gid", attachmentController.deleteAttachment);

module.exports = router;

