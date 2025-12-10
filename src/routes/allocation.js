const express = require("express");
const router = express.Router();
const allocationController = require("../controllers/allocationController");

router.get("/", allocationController.getAllocations);
router.post("/", allocationController.createAllocation);
router.get("/:allocation_gid", allocationController.getAllocation);
router.put("/:allocation_gid", allocationController.updateAllocation);
router.delete("/:allocation_gid", allocationController.deleteAllocation);

module.exports = router;

