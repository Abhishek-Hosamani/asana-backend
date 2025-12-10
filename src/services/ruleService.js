const { wrapCollection } = require("../utils/collectionWrapper");

const rules = wrapCollection("rules");

// Trigger a rule
exports.triggerRule = async (ruleId, triggerData) => {
    const rule = await rules.findById(ruleId);
    if (!rule) {
        throw new Error("Rule not found");
    }
    
    if (!rule.enabled) {
        throw new Error("Rule is not enabled");
    }
    
    // In a real implementation, this would execute the rule's action
    // For now, we'll just return the rule
    return {
        rule: rule,
        triggered: true,
        result: "Rule triggered successfully"
    };
};

