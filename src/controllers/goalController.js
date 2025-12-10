const goalService = require("../services/goalService");

// Get a goal
exports.getGoal = async (req, res) => {
    try {
        const goal = await goalService.getGoalById(req.params.goal_gid);
        if (!goal) {
            return res.status(404).json({ errors: [{ message: "Goal not found" }] });
        }
        res.status(200).json({ data: goal });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Update a goal
exports.updateGoal = async (req, res) => {
    try {
        const goal = await goalService.updateGoal(req.params.goal_gid, req.body);
        if (!goal) {
            return res.status(404).json({ errors: [{ message: "Goal not found" }] });
        }
        res.status(200).json({ data: goal });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Delete a goal
exports.deleteGoal = async (req, res) => {
    try {
        const result = await goalService.deleteGoal(req.params.goal_gid);
        if (!result) {
            return res.status(404).json({ errors: [{ message: "Goal not found" }] });
        }
        res.status(200).json({ data: {} });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get goals
exports.getGoals = async (req, res) => {
    try {
        const goals = await goalService.getGoals(req.query);
        res.status(200).json({ data: goals });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Create a goal
exports.createGoal = async (req, res) => {
    try {
        const goal = await goalService.createGoal(req.body);
        res.status(201).json({ data: goal });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Create a goal metric
exports.createGoalMetric = async (req, res) => {
    try {
        const goal = await goalService.createGoalMetric(req.params.goal_gid, req.body);
        res.status(200).json({ data: goal });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Update a goal metric
exports.updateGoalMetric = async (req, res) => {
    try {
        const goal = await goalService.updateGoalMetric(req.params.goal_gid, req.body);
        res.status(200).json({ data: goal });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Add collaborator
exports.addCollaborator = async (req, res) => {
    try {
        const goal = await goalService.addCollaborator(req.params.goal_gid, req.body);
        res.status(200).json({ data: goal });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Remove collaborator
exports.removeCollaborator = async (req, res) => {
    try {
        const goal = await goalService.removeCollaborator(req.params.goal_gid, req.body);
        res.status(200).json({ data: goal });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get parent goals
exports.getParentGoals = async (req, res) => {
    try {
        const parentGoals = await goalService.getParentGoals(req.params.goal_gid);
        res.status(200).json({ data: parentGoals });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Add supporting relationship
exports.addSupportingRelationship = async (req, res) => {
    try {
        const relationship = await goalService.addSupportingRelationship(req.params.goal_gid, req.body);
        res.status(200).json({ data: relationship });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Remove supporting relationship
exports.removeSupportingRelationship = async (req, res) => {
    try {
        const result = await goalService.removeSupportingRelationship(req.params.goal_gid, req.body);
        res.status(200).json({ data: result });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Add custom field
exports.addCustomField = async (req, res) => {
    try {
        const goal = await goalService.addCustomField(req.params.goal_gid, req.body);
        res.status(200).json({ data: goal });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Remove custom field
exports.removeCustomField = async (req, res) => {
    try {
        const goal = await goalService.removeCustomField(req.params.goal_gid, req.body);
        res.status(200).json({ data: goal });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

