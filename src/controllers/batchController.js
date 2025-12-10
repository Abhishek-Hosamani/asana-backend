const batchService = require("../services/batchService");

exports.submitParallelRequests = async (req, res) => {
    try {
        const results = await batchService.submitParallelRequests(req.body);
        res.status(200).json({ data: results });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

