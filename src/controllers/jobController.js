const jobService = require("../services/jobService");

exports.getJob = async (req, res) => {
    try {
        const job = await jobService.getJobById(req.params.job_gid);
        if (!job) {
            return res.status(404).json({ errors: [{ message: "Job not found" }] });
        }
        res.status(200).json({ data: job });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

