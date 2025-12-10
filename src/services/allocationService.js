const { wrapCollection } = require("../utils/collectionWrapper");

const allocations = wrapCollection("allocations");

exports.getAllocationById = async (allocationId) => {
    return await allocations.findById(allocationId);
};

exports.updateAllocation = async (allocationId, updateData) => {
    return await allocations.updateById(allocationId, updateData);
};

exports.deleteAllocation = async (allocationId) => {
    return await allocations.deleteById(allocationId);
};

exports.getAllocations = async (filters) => {
    const query = {};
    
    if (filters.project) {
        query["project.gid"] = filters.project;
    }
    if (filters.user) {
        query["user.gid"] = filters.user;
    }
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await allocations.find(query, { limit, skip: offset });
};

exports.createAllocation = async (allocationData) => {
    return await allocations.insert(allocationData);
};

