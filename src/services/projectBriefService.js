const { wrapCollection } = require("../utils/collectionWrapper");

const projectBriefs = wrapCollection("projectbriefs");
const projects = wrapCollection("projects");

// Get a project brief by ID
exports.getProjectBriefById = async (briefId) => {
    return await projectBriefs.findById(briefId);
};

// Update a project brief
exports.updateProjectBrief = async (briefId, updateData) => {
    return await projectBriefs.updateById(briefId, updateData);
};

// Delete a project brief
exports.deleteProjectBrief = async (briefId) => {
    return await projectBriefs.deleteById(briefId);
};

// Create a project brief
exports.createProjectBrief = async (projectId, briefData) => {
    const project = await projects.findById(projectId);
    if (!project) {
        throw new Error("Project not found");
    }
    
    briefData.project = {
        gid: project._id.toString(),
        resource_type: "project",
        name: project.name
    };
    
    return await projectBriefs.insert(briefData);
};

