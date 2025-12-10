const express = require("express");
const router = express.Router();
const typeaheadController = require("../controllers/typeaheadController");

router.get("/", typeaheadController.getTypeahead);

module.exports = router;

