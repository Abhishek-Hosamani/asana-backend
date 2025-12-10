const express = require("express");
const router = express.Router();
const budgetController = require("../controllers/budgetController");

router.get("/", budgetController.getAllBudgets);
router.post("/", budgetController.createBudget);
router.get("/:budget_gid", budgetController.getBudget);
router.put("/:budget_gid", budgetController.updateBudget);
router.delete("/:budget_gid", budgetController.deleteBudget);

module.exports = router;

