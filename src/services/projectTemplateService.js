const { wrapCollection } = require("../utils/collectionWrapper");

const projectTemplates = wrapCollection("projecttemplates");
const projects = wrapCollection("projects");

// Get a project template by ID
exports.getProjectTemplateById = async (templateId) => {
    return await projectTemplates.findById(templateId);
};

// Delete a project template
exports.deleteProjectTemplate = async (templateId) => {
    return await projectTemplates.deleteById(templateId);
};

// Get multiple project templates with filters
exports.getProjectTemplates = async (filters) => {
    const query = {};
    
    if (filters.workspace) {
        query["workspace.gid"] = filters.workspace;
    }
    if (filters.team) {
        query["team.gid"] = filters.team;
    }
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await projectTemplates.find(query, { limit, skip: offset });
};

// Get a team's project templates
exports.getTeamProjectTemplates = async (teamId, filters) => {
    const query = { "team.gid": teamId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await projectTemplates.find(query, { limit, skip: offset });
};

// Instantiate a project from a project template
exports.instantiateProjectTemplate = async (templateId, projectData) => {
    const template = await projectTemplates.findById(templateId);
    if (!template) {
        throw new Error("Project template not found");
    }
    
    const newProjectData = {
        name: projectData.name || template.name,
        notes: template.description,
        color: template.color,
        public: projectData.public !== undefined ? projectData.public : template.public,
        team: projectData.team || template.team,
        workspace: projectData.workspace
    };
    
    return await projects.insert(newProjectData);
};

