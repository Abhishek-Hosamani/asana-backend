const portfolioService = require("../services/portfolioService");

// Get multiple portfolios
exports.getPortfolios = async (req, res) => {
    try {
        const portfolios = await portfolioService.getPortfolios(req.query);
        res.status(200).json({ data: portfolios });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Create a portfolio
exports.createPortfolio = async (req, res) => {
    try {
        const portfolio = await portfolioService.createPortfolio(req.body);
        res.status(201).json({ data: portfolio });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get a portfolio
exports.getPortfolio = async (req, res) => {
    try {
        const portfolio = await portfolioService.getPortfolioById(req.params.portfolio_gid);
        if (!portfolio) {
            return res.status(404).json({ errors: [{ message: "Portfolio not found" }] });
        }
        res.status(200).json({ data: portfolio });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Update a portfolio
exports.updatePortfolio = async (req, res) => {
    try {
        const portfolio = await portfolioService.updatePortfolio(req.params.portfolio_gid, req.body);
        if (!portfolio) {
            return res.status(404).json({ errors: [{ message: "Portfolio not found" }] });
        }
        res.status(200).json({ data: portfolio });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Delete a portfolio
exports.deletePortfolio = async (req, res) => {
    try {
        const result = await portfolioService.deletePortfolio(req.params.portfolio_gid);
        if (!result) {
            return res.status(404).json({ errors: [{ message: "Portfolio not found" }] });
        }
        res.status(200).json({ data: {} });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get portfolio items
exports.getPortfolioItems = async (req, res) => {
    try {
        const items = await portfolioService.getPortfolioItems(req.params.portfolio_gid, req.query);
        res.status(200).json({ data: items });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Add portfolio item
exports.addPortfolioItem = async (req, res) => {
    try {
        const result = await portfolioService.addPortfolioItem(req.params.portfolio_gid, req.body);
        res.status(200).json({ data: result });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Remove portfolio item
exports.removePortfolioItem = async (req, res) => {
    try {
        const result = await portfolioService.removePortfolioItem(req.params.portfolio_gid, req.body);
        res.status(200).json({ data: result });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Add custom field
exports.addCustomField = async (req, res) => {
    try {
        const portfolio = await portfolioService.addCustomField(req.params.portfolio_gid, req.body);
        res.status(200).json({ data: portfolio });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Remove custom field
exports.removeCustomField = async (req, res) => {
    try {
        const portfolio = await portfolioService.removeCustomField(req.params.portfolio_gid, req.body);
        res.status(200).json({ data: portfolio });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Add users
exports.addUsers = async (req, res) => {
    try {
        const portfolio = await portfolioService.addUsers(req.params.portfolio_gid, req.body);
        res.status(200).json({ data: portfolio });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Remove users
exports.removeUsers = async (req, res) => {
    try {
        const portfolio = await portfolioService.removeUsers(req.params.portfolio_gid, req.body);
        res.status(200).json({ data: portfolio });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

