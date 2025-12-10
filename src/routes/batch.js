const express = require("express");
const router = express.Router();
const batchController = require("../controllers/batchController");

router.post("/", batchController.submitParallelRequests);

module.exports = router;

