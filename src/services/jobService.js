const { wrapCollection } = require("../utils/collectionWrapper");

const jobs = wrapCollection("jobs");

exports.getJobById = async (jobId) => {
    return await jobs.findById(jobId);
};

exports.createJob = async (jobData) => {
    return await jobs.insert(jobData);
};

exports.updateJob = async (jobId, updateData) => {
    return await jobs.updateById(jobId, updateData);
};

