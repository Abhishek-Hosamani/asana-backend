const { wrapCollection } = require("../utils/collectionWrapper");

const budgets = wrapCollection("budgets");

exports.getAllBudgets = async (filters) => {
    const query = {};
    
    if (filters.project) {
        query["project.gid"] = filters.project;
    }
    if (filters.time_period) {
        query["time_period.gid"] = filters.time_period;
    }
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await budgets.find(query, { limit, skip: offset });
};

exports.createBudget = async (budgetData) => {
    return await budgets.insert(budgetData);
};

exports.getBudgetById = async (budgetId) => {
    return await budgets.findById(budgetId);
};

exports.updateBudget = async (budgetId, updateData) => {
    return await budgets.updateById(budgetId, updateData);
};

exports.deleteBudget = async (budgetId) => {
    return await budgets.deleteById(budgetId);
};

