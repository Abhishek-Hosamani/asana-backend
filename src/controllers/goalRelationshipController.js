const goalRelationshipService = require("../services/goalRelationshipService");

// Get a goal relationship
exports.getGoalRelationship = async (req, res) => {
    try {
        const relationship = await goalRelationshipService.getGoalRelationshipById(req.params.goal_relationship_gid);
        if (!relationship) {
            return res.status(404).json({ errors: [{ message: "Goal relationship not found" }] });
        }
        res.status(200).json({ data: relationship });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Update a goal relationship
exports.updateGoalRelationship = async (req, res) => {
    try {
        const relationship = await goalRelationshipService.updateGoalRelationship(req.params.goal_relationship_gid, req.body);
        if (!relationship) {
            return res.status(404).json({ errors: [{ message: "Goal relationship not found" }] });
        }
        res.status(200).json({ data: relationship });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get goal relationships
exports.getGoalRelationships = async (req, res) => {
    try {
        const relationships = await goalRelationshipService.getGoalRelationships(req.query);
        res.status(200).json({ data: relationships });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Add a supporting goal relationship
exports.addSupportingRelationship = async (req, res) => {
    try {
        const relationship = await goalRelationshipService.addSupportingRelationship(req.body);
        res.status(201).json({ data: relationship });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Remove a supporting goal relationship
exports.removeSupportingRelationship = async (req, res) => {
    try {
        const result = await goalRelationshipService.removeSupportingRelationship(req.params.goal_relationship_gid);
        if (!result) {
            return res.status(404).json({ errors: [{ message: "Goal relationship not found" }] });
        }
        res.status(200).json({ data: {} });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

