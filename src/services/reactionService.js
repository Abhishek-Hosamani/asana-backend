const { wrapCollection } = require("../utils/collectionWrapper");

const reactions = wrapCollection("reactions");

exports.getReactions = async (filters) => {
    const query = {};
    
    if (filters.parent) {
        query["parent.gid"] = filters.parent;
    }
    if (filters.emoji) {
        query.emoji = filters.emoji;
    }
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await reactions.find(query, { limit, skip: offset });
};

exports.createReaction = async (reactionData) => {
    return await reactions.insert(reactionData);
};

