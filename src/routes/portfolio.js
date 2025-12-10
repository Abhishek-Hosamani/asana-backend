const express = require("express");
const router = express.Router();
const portfolioController = require("../controllers/portfolioController");
const membershipController = require("../controllers/membershipController");

// Portfolio operations
router.get("/", portfolioController.getPortfolios);
router.post("/", portfolioController.createPortfolio);
router.get("/:portfolio_gid", portfolioController.getPortfolio);
router.put("/:portfolio_gid", portfolioController.updatePortfolio);
router.delete("/:portfolio_gid", portfolioController.deletePortfolio);

// Portfolio items
router.get("/:portfolio_gid/items", portfolioController.getPortfolioItems);
router.post("/:portfolio_gid/addItem", portfolioController.addPortfolioItem);
router.post("/:portfolio_gid/removeItem", portfolioController.removePortfolioItem);

// Custom fields
router.post("/:portfolio_gid/addCustomFieldSetting", portfolioController.addCustomField);
router.post("/:portfolio_gid/removeCustomFieldSetting", portfolioController.removeCustomField);

// Members
router.post("/:portfolio_gid/addMembers", portfolioController.addUsers);
router.post("/:portfolio_gid/removeMembers", portfolioController.removeUsers);

// Portfolio memberships
router.get("/:portfolio_gid/portfolio_memberships", membershipController.getMembershipsFromPortfolio);

module.exports = router;
