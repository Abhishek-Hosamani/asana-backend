const express = require("express");
const router = express.Router();
const accessRequestController = require("../controllers/accessRequestController");

// Access request operations
router.get("/", accessRequestController.getAccessRequests);
router.post("/", accessRequestController.createAccessRequest);
router.post("/:access_request_gid/approve", accessRequestController.approveAccessRequest);
router.post("/:access_request_gid/reject", accessRequestController.rejectAccessRequest);

module.exports = router;

