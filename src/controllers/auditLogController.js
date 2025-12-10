const auditLogService = require("../services/auditLogService");

// Get audit log events
exports.getAuditLogEvents = async (req, res) => {
    try {
        const events = await auditLogService.getAuditLogEvents(req.query);
        res.status(200).json({ data: events });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

