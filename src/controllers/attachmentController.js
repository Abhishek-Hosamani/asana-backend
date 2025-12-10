const attachmentService = require("../services/attachmentService");

// Get an attachment
exports.getAttachment = async (req, res) => {
    try {
        const attachment = await attachmentService.getAttachmentById(req.params.attachment_gid);
        if (!attachment) {
            return res.status(404).json({ errors: [{ message: "Attachment not found" }] });
        }
        res.status(200).json({ data: attachment });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Delete an attachment
exports.deleteAttachment = async (req, res) => {
    try {
        const result = await attachmentService.deleteAttachment(req.params.attachment_gid);
        if (!result) {
            return res.status(404).json({ errors: [{ message: "Attachment not found" }] });
        }
        res.status(200).json({ data: {} });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get attachments from an object
exports.getAttachmentsFromObject = async (req, res) => {
    try {
        const attachments = await attachmentService.getAttachmentsFromObject(req.query);
        res.status(200).json({ data: attachments });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Upload an attachment
exports.uploadAttachment = async (req, res) => {
    try {
        const attachment = await attachmentService.uploadAttachment(req.body);
        res.status(201).json({ data: attachment });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

