const { wrapCollection } = require("../utils/collectionWrapper");

const portfolios = wrapCollection("portfolios");
const projects = wrapCollection("projects");
const customFields = wrapCollection("customfields");
const users = wrapCollection("users");

// Get portfolios with filters
exports.getPortfolios = async (filters) => {
    const query = {};
    
    if (filters.workspace) {
        query["workspace.gid"] = filters.workspace;
    }
    if (filters.owner) {
        query["owner.gid"] = filters.owner;
    }
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await portfolios.find(query, { limit, skip: offset });
};

// Create a new portfolio
exports.createPortfolio = async (portfolioData) => {
    return await portfolios.insert(portfolioData);
};

// Get portfolio by ID
exports.getPortfolioById = async (portfolioId) => {
    return await portfolios.findById(portfolioId);
};

// Update a portfolio
exports.updatePortfolio = async (portfolioId, updateData) => {
    return await portfolios.updateById(portfolioId, updateData);
};

// Delete a portfolio
exports.deletePortfolio = async (portfolioId) => {
    return await portfolios.deleteById(portfolioId);
};

// Get portfolio items (projects)
exports.getPortfolioItems = async (portfolioId, filters) => {
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await projects.find({}, { limit, skip: offset });
};

// Add portfolio item
exports.addPortfolioItem = async (portfolioId, data) => {
    const portfolio = await portfolios.findById(portfolioId);
    if (!portfolio) {
        throw new Error("Portfolio not found");
    }
    
    const project = await projects.findById(data.item);
    if (!project) {
        throw new Error("Project not found");
    }
    
    return { success: true };
};

// Remove portfolio item
exports.removePortfolioItem = async (portfolioId, data) => {
    const portfolio = await portfolios.findById(portfolioId);
    if (!portfolio) {
        throw new Error("Portfolio not found");
    }
    
    return { success: true };
};

// Add custom field
exports.addCustomField = async (portfolioId, data) => {
    const portfolio = await portfolios.findById(portfolioId);
    if (!portfolio) {
        throw new Error("Portfolio not found");
    }
    
    const customField = await customFields.findById(data.custom_field);
    if (!customField) {
        throw new Error("Custom field not found");
    }
    
    const custom_field_settings = portfolio.custom_field_settings || [];
    const fieldExists = custom_field_settings.some(
        f => f.custom_field.gid === customField.gid
    );
    
    if (!fieldExists) {
        custom_field_settings.push({
            gid: customField.gid,
            resource_type: "custom_field_setting",
            custom_field: {
                gid: customField.gid,
                resource_type: "custom_field",
                name: customField.name
            }
        });
    }
    
    return await portfolios.updateById(portfolioId, { custom_field_settings });
};

// Remove custom field
exports.removeCustomField = async (portfolioId, data) => {
    const portfolio = await portfolios.findById(portfolioId);
    if (!portfolio) {
        throw new Error("Portfolio not found");
    }
    
    const custom_field_settings = (portfolio.custom_field_settings || []).filter(
        f => f.custom_field.gid !== data.custom_field
    );
    
    return await portfolios.updateById(portfolioId, { custom_field_settings });
};

// Add users
exports.addUsers = async (portfolioId, data) => {
    const portfolio = await portfolios.findById(portfolioId);
    if (!portfolio) {
        throw new Error("Portfolio not found");
    }
    
    const members = portfolio.members || [];

    for (const userId of data.members) {
        const user = await users.findById(userId);
        if (user) {
            const userExists = members.some(m => m.gid === user.gid);
            if (!userExists) {
                members.push({
                    gid: user.gid,
                    resource_type: "user",
                    name: user.name
                });
            }
        }
    }
    
    return await portfolios.updateById(portfolioId, { members });
};

// Remove users
exports.removeUsers = async (portfolioId, data) => {
    const portfolio = await portfolios.findById(portfolioId);
    if (!portfolio) {
        throw new Error("Portfolio not found");
    }
    
    const members = (portfolio.members || []).filter(m => !data.members.includes(m.gid));
    return await portfolios.updateById(portfolioId, { members });
};

