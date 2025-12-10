const membershipService = require("../services/membershipService");

// Get multiple memberships
exports.getMemberships = async (req, res) => {
    try {
        const memberships = await membershipService.getMemberships(req.query);
        res.status(200).json({ data: memberships });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Create a membership
exports.createMembership = async (req, res) => {
    try {
        const membership = await membershipService.createMembership(req.body);
        res.status(201).json({ data: membership });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get a membership
exports.getMembership = async (req, res) => {
    try {
        const membership = await membershipService.getMembershipById(req.params.membership_gid);
        if (!membership) {
            return res.status(404).json({ errors: [{ message: "Membership not found" }] });
        }
        res.status(200).json({ data: membership });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Update a membership
exports.updateMembership = async (req, res) => {
    try {
        const membership = await membershipService.updateMembership(req.params.membership_gid, req.body);
        if (!membership) {
            return res.status(404).json({ errors: [{ message: "Membership not found" }] });
        }
        res.status(200).json({ data: membership });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Delete a membership
exports.deleteMembership = async (req, res) => {
    try {
        const result = await membershipService.deleteMembership(req.params.membership_gid);
        if (!result) {
            return res.status(404).json({ errors: [{ message: "Membership not found" }] });
        }
        res.status(200).json({ data: {} });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Portfolio Memberships
exports.getPortfolioMemberships = async (req, res) => {
    try {
        const memberships = await membershipService.getPortfolioMemberships(req.query);
        res.status(200).json({ data: memberships });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.getPortfolioMembership = async (req, res) => {
    try {
        const membership = await membershipService.getPortfolioMembershipById(req.params.membership_gid);
        if (!membership) {
            return res.status(404).json({ errors: [{ message: "Portfolio membership not found" }] });
        }
        res.status(200).json({ data: membership });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.getMembershipsFromPortfolio = async (req, res) => {
    try {
        const memberships = await membershipService.getMembershipsFromPortfolio(req.params.portfolio_gid, req.query);
        res.status(200).json({ data: memberships });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Project Memberships
exports.getProjectMembership = async (req, res) => {
    try {
        const membership = await membershipService.getProjectMembershipById(req.params.membership_gid);
        if (!membership) {
            return res.status(404).json({ errors: [{ message: "Project membership not found" }] });
        }
        res.status(200).json({ data: membership });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.getMembershipsFromProject = async (req, res) => {
    try {
        const memberships = await membershipService.getMembershipsFromProject(req.params.project_gid, req.query);
        res.status(200).json({ data: memberships });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Team Memberships
exports.getTeamMembership = async (req, res) => {
    try {
        const membership = await membershipService.getTeamMembershipById(req.params.membership_gid);
        if (!membership) {
            return res.status(404).json({ errors: [{ message: "Team membership not found" }] });
        }
        res.status(200).json({ data: membership });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.getTeamMemberships = async (req, res) => {
    try {
        const memberships = await membershipService.getTeamMemberships(req.query);
        res.status(200).json({ data: memberships });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.getMembershipsFromTeam = async (req, res) => {
    try {
        const memberships = await membershipService.getMembershipsFromTeam(req.params.team_gid, req.query);
        res.status(200).json({ data: memberships });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.getMembershipsFromUser = async (req, res) => {
    try {
        const memberships = await membershipService.getMembershipsFromUser(req.params.user_gid, req.query);
        res.status(200).json({ data: memberships });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Workspace Memberships
exports.getWorkspaceMembership = async (req, res) => {
    try {
        const membership = await membershipService.getWorkspaceMembershipById(req.params.membership_gid);
        if (!membership) {
            return res.status(404).json({ errors: [{ message: "Workspace membership not found" }] });
        }
        res.status(200).json({ data: membership });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.getWorkspaceMembershipsForUser = async (req, res) => {
    try {
        const memberships = await membershipService.getWorkspaceMembershipsForUser(req.params.user_gid, req.query);
        res.status(200).json({ data: memberships });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.getWorkspaceMembershipsForWorkspace = async (req, res) => {
    try {
        const memberships = await membershipService.getWorkspaceMembershipsForWorkspace(req.params.workspace_gid, req.query);
        res.status(200).json({ data: memberships });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

