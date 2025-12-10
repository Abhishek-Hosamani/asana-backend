const { wrapCollection } = require("../utils/collectionWrapper");

const tasks = wrapCollection("tasks");
const projects = wrapCollection("projects");
const users = wrapCollection("users");
const tags = wrapCollection("tags");
const portfolios = wrapCollection("portfolios");

exports.getTypeahead = async (filters) => {
    const { resource_type, query, workspace, limit = 20 } = filters;
    const searchQuery = query || "";
    const searchLimit = parseInt(limit);
    
    let results = [];
    
    // Search based on resource type
    if (resource_type === "task" || !resource_type) {
        const taskResults = await tasks.find({
            name: { $regex: searchQuery, $options: "i" },
            ...(workspace && { "workspace.gid": workspace })
        }, { limit: searchLimit });
        results = [...results, ...taskResults];
    }
    
    if (resource_type === "project" || !resource_type) {
        const projectResults = await projects.find({
            name: { $regex: searchQuery, $options: "i" },
            ...(workspace && { "workspace.gid": workspace })
        }, { limit: searchLimit });
        results = [...results, ...projectResults];
    }
    
    if (resource_type === "user" || !resource_type) {
        const userResults = await users.find({
            name: { $regex: searchQuery, $options: "i" }
        }, { limit: searchLimit });
        results = [...results, ...userResults];
    }
    
    if (resource_type === "tag" || !resource_type) {
        const tagResults = await tags.find({
            name: { $regex: searchQuery, $options: "i" },
            ...(workspace && { "workspace.gid": workspace })
        }, { limit: searchLimit });
        results = [...results, ...tagResults];
    }
    
    if (resource_type === "portfolio" || !resource_type) {
        const portfolioResults = await portfolios.find({
            name: { $regex: searchQuery, $options: "i" },
            ...(workspace && { "workspace.gid": workspace })
        }, { limit: searchLimit });
        results = [...results, ...portfolioResults];
    }
    
    return results.slice(0, searchLimit);
};

