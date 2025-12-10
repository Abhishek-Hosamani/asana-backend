const { wrapCollection } = require("../utils/collectionWrapper");

const attachments = wrapCollection("attachments");
const tasks = wrapCollection("tasks");

// Get attachment by ID
exports.getAttachmentById = async (attachmentId) => {
    return await attachments.findById(attachmentId);
};

// Delete an attachment
exports.deleteAttachment = async (attachmentId) => {
    return await attachments.deleteById(attachmentId);
};

// Get attachments from an object
exports.getAttachmentsFromObject = async (filters) => {
    const query = {};
    
    if (filters.parent) {
        query["parent.gid"] = filters.parent;
    }
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await attachments.find(query, { limit, skip: offset });
};

// Upload an attachment
exports.uploadAttachment = async (attachmentData) => {
    if (attachmentData.parent) {
        const task = await tasks.findById(attachmentData.parent);
        if (task) {
            attachmentData.parent = {
                gid: task.gid,
                resource_type: "task",
                name: task.name
            };
        }
    }
    
    return await attachments.insert(attachmentData);
};

