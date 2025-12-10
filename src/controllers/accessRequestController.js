const accessRequestService = require("../services/accessRequestService");

// Get access requests
exports.getAccessRequests = async (req, res) => {
    try {
        const requests = await accessRequestService.getAccessRequests(req.query);
        res.status(200).json({ data: requests });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Create an access request
exports.createAccessRequest = async (req, res) => {
    try {
        const request = await accessRequestService.createAccessRequest(req.body);
        res.status(201).json({ data: request });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Approve an access request
exports.approveAccessRequest = async (req, res) => {
    try {
        const request = await accessRequestService.approveAccessRequest(req.params.access_request_gid, req.body);
        res.status(200).json({ data: request });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Reject an access request
exports.rejectAccessRequest = async (req, res) => {
    try {
        const request = await accessRequestService.rejectAccessRequest(req.params.access_request_gid, req.body);
        res.status(200).json({ data: request });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

