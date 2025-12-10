const ruleService = require("../services/ruleService");

// Trigger a rule
exports.triggerRule = async (req, res) => {
    try {
        const result = await ruleService.triggerRule(req.params.rule_gid, req.body);
        res.status(200).json({ data: result });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

