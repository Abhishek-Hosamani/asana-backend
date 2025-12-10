const { wrapCollection } = require("../utils/collectionWrapper");

const goals = wrapCollection("goals");
const users = wrapCollection("users");
const customFields = wrapCollection("customfields");
const goalRelationships = wrapCollection("goalrelationships");

// Get goal by ID
exports.getGoalById = async (goalId) => {
    return await goals.findById(goalId);
};

// Update a goal
exports.updateGoal = async (goalId, updateData) => {
    return await goals.updateById(goalId, updateData);
};

// Delete a goal
exports.deleteGoal = async (goalId) => {
    return await goals.deleteById(goalId);
};

// Get goals with filters
exports.getGoals = async (filters) => {
    const query = {};
    
    if (filters.workspace) {
        query["workspace.gid"] = filters.workspace;
    }
    if (filters.team) {
        query["team.gid"] = filters.team;
    }
    if (filters.time_period) {
        query["time_period.gid"] = filters.time_period;
    }
    if (filters.is_workspace_level) {
        query.is_workspace_level = filters.is_workspace_level === "true";
    }
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await goals.find(query, { limit, skip: offset });
};

// Create a new goal
exports.createGoal = async (goalData) => {
    return await goals.insert(goalData);
};

// Create a goal metric
exports.createGoalMetric = async (goalId, metricData) => {
    const goal = await goals.findById(goalId);
    if (!goal) {
        throw new Error("Goal not found");
    }
    
    return await goals.updateById(goalId, { metric: metricData });
};

// Update a goal metric
exports.updateGoalMetric = async (goalId, metricData) => {
    const goal = await goals.findById(goalId);
    if (!goal) {
        throw new Error("Goal not found");
    }
    
    if (!goal.metric) {
        return await goals.updateById(goalId, { metric: metricData });
    }

    return await goals.updateById(goalId, { metric: { ...goal.metric, ...metricData } });
};

// Add collaborator
exports.addCollaborator = async (goalId, data) => {
    const goal = await goals.findById(goalId);
    if (!goal) {
        throw new Error("Goal not found");
    }
    
    const user = await users.findById(data.user);
    if (!user) {
        throw new Error("User not found");
    }
    
    const followers = goal.followers || [];
    const followerExists = followers.some(f => f.gid === user.gid);
    if (!followerExists) {
        followers.push({
            gid: user.gid,
            resource_type: "user",
            name: user.name
        });
    }
    
    return await goals.updateById(goalId, { followers });
};

// Remove collaborator
exports.removeCollaborator = async (goalId, data) => {
    const goal = await goals.findById(goalId);
    if (!goal) {
        throw new Error("Goal not found");
    }
    
    const followers = (goal.followers || []).filter(f => f.gid !== data.user);
    return await goals.updateById(goalId, { followers });
};

// Get parent goals from a goal
exports.getParentGoals = async (goalId) => {
    const relationships = await goalRelationships
        .raw()
        .find({
        "supporting_resource.gid": goalId,
        resource_subtype: "subgoal"
    })
        .toArray();

    return relationships.map(rel => rel.supported_goal);
};

// Add supporting relationship
exports.addSupportingRelationship = async (goalId, data) => {
    const goal = await goals.findById(goalId);
    if (!goal) {
        throw new Error("Goal not found");
    }
    
    return await goalRelationships.insert({
        ...data,
        supported_goal: {
            gid: goal.gid,
            resource_type: "goal",
            name: goal.name
        }
    });
};

// Remove supporting relationship
exports.removeSupportingRelationship = async (goalId, data) => {
    const result = await goalRelationships
        .raw()
        .findOneAndDelete({
        "supported_goal.gid": goalId,
        "supporting_resource.gid": data.supporting_resource
    });
    
    if (!result) {
        throw new Error("Goal relationship not found");
    }
    
    return {};
};

// Add custom field
exports.addCustomField = async (goalId, data) => {
    const goal = await goals.findById(goalId);
    if (!goal) {
        throw new Error("Goal not found");
    }
    
    const customField = await customFields.findById(data.custom_field);
    if (!customField) {
        throw new Error("Custom field not found");
    }
    
    const custom_fields = goal.custom_fields || [];
    const fieldExists = custom_fields.some(f => f.gid === customField.gid);
    if (!fieldExists) {
        custom_fields.push({
            gid: customField.gid,
            resource_type: "custom_field",
            name: customField.name,
            type: customField.type
        });
    }
    
    return await goals.updateById(goalId, { custom_fields });
};

// Remove custom field
exports.removeCustomField = async (goalId, data) => {
    const goal = await goals.findById(goalId);
    if (!goal) {
        throw new Error("Goal not found");
    }
    
    const custom_fields = (goal.custom_fields || []).filter(f => f.gid !== data.custom_field);
    return await goals.updateById(goalId, { custom_fields });
};

