const { wrapCollection } = require("../utils/collectionWrapper");

const sections = wrapCollection("sections");
const projects = wrapCollection("projects");
const tasks = wrapCollection("tasks");

// Get section by ID
exports.getSectionById = async (sectionId) => {
    return await sections.findById(sectionId);
};

// Update a section
exports.updateSection = async (sectionId, updateData) => {
    return await sections.updateById(sectionId, updateData);
};

// Delete a section
exports.deleteSection = async (sectionId) => {
    return await sections.deleteById(sectionId);
};

// Get sections in a project
exports.getSectionsInProject = async (projectId, filters) => {
    const query = { "project.gid": projectId };
    
    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;
    
    return await sections.find(query, { limit, skip: offset });
};

// Create a section in a project
exports.createSectionInProject = async (projectId, sectionData) => {
    const project = await projects.findById(projectId);
    if (!project) {
        throw new Error("Project not found");
    }
    
    sectionData.project = {
        gid: project._id.toString(),
        resource_type: "project",
        name: project.name
    };
    
    return await sections.insert(sectionData);
};

// Add task to section
exports.addTask = async (sectionId, data) => {
    const section = await sections.findById(sectionId);
    if (!section) {
        throw new Error("Section not found");
    }
    
    const task = await tasks.findById(data.task);
    if (!task) {
        throw new Error("Task not found");
    }
    
    const membership = task.memberships.find(m => m.section && m.section.gid === sectionId);
    if (!membership) {
        task.memberships.push({
            project: section.project,
            section: {
                gid: section._id.toString(),
                resource_type: "section",
                name: section.name
            }
        });
        await tasks.updateById(task.gid, { memberships: task.memberships });
    }
    
    return { success: true };
};

// Move or insert sections
exports.insertSection = async (sectionId, data) => {
    const section = await sections.findById(sectionId);
    if (!section) {
        throw new Error("Section not found");
    }
    
    // In a real implementation, this would handle reordering sections
    return section;
};

