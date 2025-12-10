const budgetService = require("../services/budgetService");

exports.getAllBudgets = async (req, res) => {
    try {
        const budgets = await budgetService.getAllBudgets(req.query);
        res.status(200).json({ data: budgets });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.createBudget = async (req, res) => {
    try {
        const budget = await budgetService.createBudget(req.body);
        res.status(201).json({ data: budget });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

exports.getBudget = async (req, res) => {
    try {
        const budget = await budgetService.getBudgetById(req.params.budget_gid);
        if (!budget) {
            return res.status(404).json({ errors: [{ message: "Budget not found" }] });
        }
        res.status(200).json({ data: budget });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.updateBudget = async (req, res) => {
    try {
        const budget = await budgetService.updateBudget(req.params.budget_gid, req.body);
        if (!budget) {
            return res.status(404).json({ errors: [{ message: "Budget not found" }] });
        }
        res.status(200).json({ data: budget });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

exports.deleteBudget = async (req, res) => {
    try {
        const result = await budgetService.deleteBudget(req.params.budget_gid);
        if (!result) {
            return res.status(404).json({ errors: [{ message: "Budget not found" }] });
        }
        res.status(200).json({ data: {} });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

