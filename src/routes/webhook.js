const express = require("express");
const router = express.Router();
const webhookController = require("../controllers/webhookController");

// Webhook operations
router.get("/", webhookController.getWebhooks);
router.post("/", webhookController.createWebhook);
router.get("/:webhook_gid", webhookController.getWebhook);
router.put("/:webhook_gid", webhookController.updateWebhook);
router.delete("/:webhook_gid", webhookController.deleteWebhook);

module.exports = router;

