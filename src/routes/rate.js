const express = require("express");
const router = express.Router();
const rateController = require("../controllers/rateController");

router.get("/", rateController.getRates);
router.post("/", rateController.createRate);
router.get("/:rate_gid", rateController.getRate);
router.put("/:rate_gid", rateController.updateRate);
router.delete("/:rate_gid", rateController.deleteRate);

module.exports = router;

