const { wrapCollection } = require("../utils/collectionWrapper");

const rates = wrapCollection("rates");

exports.getRates = async (filters) => {
    const query = {};
    
    if (filters.project) {
        query["project.gid"] = filters.project;
    }
    if (filters.user) {
        query["user.gid"] = filters.user;
    }
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await rates.find(query, { limit, skip: offset });
};

exports.createRate = async (rateData) => {
    return await rates.insert(rateData);
};

exports.getRateById = async (rateId) => {
    return await rates.findById(rateId);
};

exports.updateRate = async (rateId, updateData) => {
    return await rates.updateById(rateId, updateData);
};

exports.deleteRate = async (rateId) => {
    return await rates.deleteById(rateId);
};

