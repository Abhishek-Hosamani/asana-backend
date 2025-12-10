const express = require("express");
const router = express.Router();
const jobController = require("../controllers/jobController");

router.get("/:job_gid", jobController.getJob);

module.exports = router;

