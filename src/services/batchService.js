const { wrapCollection } = require("../utils/collectionWrapper");

const batches = wrapCollection("batches");

exports.submitParallelRequests = async (batchData) => {
    const batch = await batches.insert(batchData);

    return {
        message: "Batch requests submitted",
        batch_gid: batch.gid
    };
};

