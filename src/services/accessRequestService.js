const { wrapCollection } = require("../utils/collectionWrapper");

const accessRequests = wrapCollection("accessrequests");

// Get access requests with filters
exports.getAccessRequests = async (filters) => {
    const query = {};
    
    if (filters.resource) {
        query["resource.gid"] = filters.resource;
    }
    if (filters.requestor) {
        query["requestor.gid"] = filters.requestor;
    }
    if (filters.status) {
        query.status = filters.status;
    }
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await accessRequests.find(query, { limit, skip: offset });
};

// Create an access request
exports.createAccessRequest = async (requestData) => {
    return await accessRequests.insert(requestData);
};

// Approve an access request
exports.approveAccessRequest = async (requestId, approverData) => {
    const updated = await accessRequests.updateById(requestId, {
        status: "approved",
        resolved_at: new Date(),
        ...(approverData.approver ? { approver: approverData.approver } : {})
    });
    if (!updated) {
        throw new Error("Access request not found");
    }
    return updated;
};

// Reject an access request
exports.rejectAccessRequest = async (requestId, approverData) => {
    const updated = await accessRequests.updateById(requestId, {
        status: "rejected",
        resolved_at: new Date(),
        ...(approverData.approver ? { approver: approverData.approver } : {})
    });
    if (!updated) {
        throw new Error("Access request not found");
    }
    return updated;
};

