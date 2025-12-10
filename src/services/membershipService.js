const { wrapCollection } = require("../utils/collectionWrapper");

const memberships = wrapCollection("memberships");
const portfolioMemberships = wrapCollection("portfoliomemberships");
const projectMemberships = wrapCollection("projectmemberships");
const teamMemberships = wrapCollection("teammemberships");
const workspaceMemberships = wrapCollection("workspacememberships");

// General Membership operations
exports.getMemberships = async (filters) => {
    const query = {};
    
    if (filters.parent) {
        query["parent.gid"] = filters.parent;
    }
    if (filters.member) {
        query["member.gid"] = filters.member;
    }
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await memberships.find(query, { limit, skip: offset });
};

exports.createMembership = async (membershipData) => {
    return await memberships.insert(membershipData);
};

exports.getMembershipById = async (membershipId) => {
    return await memberships.findById(membershipId);
};

exports.updateMembership = async (membershipId, updateData) => {
    return await memberships.updateById(membershipId, updateData);
};

exports.deleteMembership = async (membershipId) => {
    return await memberships.deleteById(membershipId);
};

// Portfolio Memberships
exports.getPortfolioMemberships = async (filters) => {
    const query = {};
    
    if (filters.portfolio) {
        query["portfolio.gid"] = filters.portfolio;
    }
    if (filters.user) {
        query["user.gid"] = filters.user;
    }
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await portfolioMemberships.find(query, { limit, skip: offset });
};

exports.getPortfolioMembershipById = async (membershipId) => {
    return await portfolioMemberships.findById(membershipId);
};

exports.getMembershipsFromPortfolio = async (portfolioId, filters) => {
    const query = { "portfolio.gid": portfolioId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await portfolioMemberships.find(query, { limit, skip: offset });
};

// Project Memberships
exports.getProjectMembershipById = async (membershipId) => {
    return await projectMemberships.findById(membershipId);
};

exports.getMembershipsFromProject = async (projectId, filters) => {
    const query = { "project.gid": projectId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await projectMemberships.find(query, { limit, skip: offset });
};

// Team Memberships
exports.getTeamMembershipById = async (membershipId) => {
    return await teamMemberships.findById(membershipId);
};

exports.getTeamMemberships = async (filters) => {
    const query = {};
    
    if (filters.team) {
        query["team.gid"] = filters.team;
    }
    if (filters.user) {
        query["user.gid"] = filters.user;
    }
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await teamMemberships.find(query, { limit, skip: offset });
};

exports.getMembershipsFromTeam = async (teamId, filters) => {
    const query = { "team.gid": teamId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await teamMemberships.find(query, { limit, skip: offset });
};

exports.getMembershipsFromUser = async (userId, filters) => {
    const query = { "user.gid": userId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await teamMemberships.find(query, { limit, skip: offset });
};

// Workspace Memberships
exports.getWorkspaceMembershipById = async (membershipId) => {
    return await workspaceMemberships.findById(membershipId);
};

exports.getWorkspaceMembershipsForUser = async (userId, filters) => {
    const query = { "user.gid": userId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await workspaceMemberships.find(query, { limit, skip: offset });
};

exports.getWorkspaceMembershipsForWorkspace = async (workspaceId, filters) => {
    const query = { "workspace.gid": workspaceId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await workspaceMemberships.find(query, { limit, skip: offset });
};

