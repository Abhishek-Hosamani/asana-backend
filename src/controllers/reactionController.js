const reactionService = require("../services/reactionService");

exports.getReactions = async (req, res) => {
    try {
        const reactions = await reactionService.getReactions(req.query);
        res.status(200).json({ data: reactions });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

