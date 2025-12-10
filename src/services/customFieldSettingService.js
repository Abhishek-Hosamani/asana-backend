const { wrapCollection } = require("../utils/collectionWrapper");

const customFieldSettings = wrapCollection("customfieldsettings");

exports.getProjectCustomFields = async (projectId, filters) => {
    const query = { "project.gid": projectId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await customFieldSettings.find(query, { limit, skip: offset });
};

exports.getPortfolioCustomFields = async (portfolioId, filters) => {
    const query = { "portfolio.gid": portfolioId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await customFieldSettings.find(query, { limit, skip: offset });
};

exports.getTeamCustomFields = async (teamId, filters) => {
    const query = { "team.gid": teamId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await customFieldSettings.find(query, { limit, skip: offset });
};

exports.getGoalCustomFields = async (goalId, filters) => {
    const query = { "goal.gid": goalId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await customFieldSettings.find(query, { limit, skip: offset });
};

exports.createCustomFieldSetting = async (settingData) => {
    return await customFieldSettings.insert(settingData);
};

