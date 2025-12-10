const { wrapCollection } = require("../utils/collectionWrapper");

const goalRelationships = wrapCollection("goalrelationships");
const goals = wrapCollection("goals");

// Get a goal relationship by ID
exports.getGoalRelationshipById = async (relationshipId) => {
    return await goalRelationships.findById(relationshipId);
};

// Update a goal relationship
exports.updateGoalRelationship = async (relationshipId, updateData) => {
    return await goalRelationships.updateById(relationshipId, updateData);
};

// Get goal relationships with filters
exports.getGoalRelationships = async (filters) => {
    const query = {};
    
    if (filters.supported_goal) {
        query["supported_goal.gid"] = filters.supported_goal;
    }
    if (filters.resource_subtype) {
        query.resource_subtype = filters.resource_subtype;
    }
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await goalRelationships.find(query, { limit, skip: offset });
};

// Add a supporting goal relationship
exports.addSupportingRelationship = async (relationshipData) => {
    return await goalRelationships.insert(relationshipData);
};

// Remove a supporting goal relationship
exports.removeSupportingRelationship = async (relationshipId) => {
    return await goalRelationships.deleteById(relationshipId);
};

