const { wrapCollection } = require("../utils/collectionWrapper");

const projectStatuses = wrapCollection("projectstatuses");
const projects = wrapCollection("projects");

exports.getProjectStatusById = async (statusId) => {
    return await projectStatuses.findById(statusId);
};

exports.deleteProjectStatus = async (statusId) => {
    return await projectStatuses.deleteById(statusId);
};

exports.getStatusesFromProject = async (projectId, filters) => {
    const query = { "project.gid": projectId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    const cursor = projectStatuses.raw().find(query).sort({ createdAt: -1 }).limit(limit).skip(offset);
    return (await cursor.toArray()).map(doc => ({
        ...doc,
        gid: doc._id?.toString()
    }));
};

exports.createProjectStatus = async (projectId, statusData) => {
    const project = await projects.findById(projectId);
    if (!project) {
        throw new Error("Project not found");
    }
    
    statusData.project = {
        gid: project.gid,
        resource_type: "project",
        name: project.name
    };
    
    return await projectStatuses.insert(statusData);
};

