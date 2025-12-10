const webhookService = require("../services/webhookService");

// Get multiple webhooks
exports.getWebhooks = async (req, res) => {
    try {
        const webhooks = await webhookService.getWebhooks(req.query);
        res.status(200).json({ data: webhooks });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Establish a webhook
exports.createWebhook = async (req, res) => {
    try {
        const webhook = await webhookService.createWebhook(req.body);
        res.status(201).json({ data: webhook });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get a webhook
exports.getWebhook = async (req, res) => {
    try {
        const webhook = await webhookService.getWebhookById(req.params.webhook_gid);
        if (!webhook) {
            return res.status(404).json({ errors: [{ message: "Webhook not found" }] });
        }
        res.status(200).json({ data: webhook });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Update a webhook
exports.updateWebhook = async (req, res) => {
    try {
        const webhook = await webhookService.updateWebhook(req.params.webhook_gid, req.body);
        if (!webhook) {
            return res.status(404).json({ errors: [{ message: "Webhook not found" }] });
        }
        res.status(200).json({ data: webhook });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Delete a webhook
exports.deleteWebhook = async (req, res) => {
    try {
        const result = await webhookService.deleteWebhook(req.params.webhook_gid);
        if (!result) {
            return res.status(404).json({ errors: [{ message: "Webhook not found" }] });
        }
        res.status(200).json({ data: {} });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

