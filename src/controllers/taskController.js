const taskService = require("../services/taskService");

// Get multiple tasks
exports.getTasks = async (req, res) => {
    try {
        const tasks = await taskService.getTasks(req.query);
        res.status(200).json({ data: tasks });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get a single task
exports.getTask = async (req, res) => {
    try {
        const task = await taskService.getTaskById(req.params.task_gid);
        if (!task) {
            return res.status(404).json({ errors: [{ message: "Task not found" }] });
        }
        res.status(200).json({ data: task });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Create a task
exports.createTask = async (req, res) => {
    try {
        const task = await taskService.createTask(req.body);
        res.status(201).json({ data: task });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Update a task
exports.updateTask = async (req, res) => {
    try {
        const task = await taskService.updateTask(req.params.task_gid, req.body);
        if (!task) {
            return res.status(404).json({ errors: [{ message: "Task not found" }] });
        }
        res.status(200).json({ data: task });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Delete a task
exports.deleteTask = async (req, res) => {
    try {
        const result = await taskService.deleteTask(req.params.task_gid);
        if (!result) {
            return res.status(404).json({ errors: [{ message: "Task not found" }] });
        }
        res.status(200).json({ data: {} });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Duplicate a task
exports.duplicateTask = async (req, res) => {
    try {
        const task = await taskService.duplicateTask(req.params.task_gid, req.body);
        res.status(201).json({ data: task });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get tasks from a project
exports.getTasksFromProject = async (req, res) => {
    try {
        const tasks = await taskService.getTasksFromProject(req.params.project_gid, req.query);
        res.status(200).json({ data: tasks });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get tasks from a section
exports.getTasksFromSection = async (req, res) => {
    try {
        const tasks = await taskService.getTasksFromSection(req.params.section_gid, req.query);
        res.status(200).json({ data: tasks });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get tasks from a tag
exports.getTasksFromTag = async (req, res) => {
    try {
        const tasks = await taskService.getTasksFromTag(req.params.tag_gid, req.query);
        res.status(200).json({ data: tasks });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get tasks from a user task list
exports.getTasksFromUserTaskList = async (req, res) => {
    try {
        const tasks = await taskService.getTasksFromUserTaskList(req.params.user_task_list_gid, req.query);
        res.status(200).json({ data: tasks });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get subtasks from a task
exports.getSubtasks = async (req, res) => {
    try {
        const subtasks = await taskService.getSubtasks(req.params.task_gid, req.query);
        res.status(200).json({ data: subtasks });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Create a subtask
exports.createSubtask = async (req, res) => {
    try {
        const subtask = await taskService.createSubtask(req.params.task_gid, req.body);
        res.status(201).json({ data: subtask });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Set parent of a task
exports.setParent = async (req, res) => {
    try {
        const task = await taskService.setParent(req.params.task_gid, req.body);
        res.status(200).json({ data: task });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get dependencies
exports.getDependencies = async (req, res) => {
    try {
        const dependencies = await taskService.getDependencies(req.params.task_gid);
        res.status(200).json({ data: dependencies });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Set dependencies
exports.setDependencies = async (req, res) => {
    try {
        const task = await taskService.setDependencies(req.params.task_gid, req.body);
        res.status(200).json({ data: task });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Unlink dependencies
exports.unlinkDependencies = async (req, res) => {
    try {
        const task = await taskService.unlinkDependencies(req.params.task_gid, req.body);
        res.status(200).json({ data: task });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get dependents
exports.getDependents = async (req, res) => {
    try {
        const dependents = await taskService.getDependents(req.params.task_gid);
        res.status(200).json({ data: dependents });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Set dependents
exports.setDependents = async (req, res) => {
    try {
        const task = await taskService.setDependents(req.params.task_gid, req.body);
        res.status(200).json({ data: task });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Unlink dependents
exports.unlinkDependents = async (req, res) => {
    try {
        const task = await taskService.unlinkDependents(req.params.task_gid, req.body);
        res.status(200).json({ data: task });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Add project to task
exports.addProject = async (req, res) => {
    try {
        const task = await taskService.addProject(req.params.task_gid, req.body);
        res.status(200).json({ data: task });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Remove project from task
exports.removeProject = async (req, res) => {
    try {
        const task = await taskService.removeProject(req.params.task_gid, req.body);
        res.status(200).json({ data: task });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Get tags from task
exports.getTags = async (req, res) => {
    try {
        const tags = await taskService.getTags(req.params.task_gid);
        res.status(200).json({ data: tags });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Add tag to task
exports.addTag = async (req, res) => {
    try {
        const task = await taskService.addTag(req.params.task_gid, req.body);
        res.status(200).json({ data: task });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Remove tag from task
exports.removeTag = async (req, res) => {
    try {
        const task = await taskService.removeTag(req.params.task_gid, req.body);
        res.status(200).json({ data: task });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Add followers to task
exports.addFollowers = async (req, res) => {
    try {
        const task = await taskService.addFollowers(req.params.task_gid, req.body);
        res.status(200).json({ data: task });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Remove followers from task
exports.removeFollowers = async (req, res) => {
    try {
        const task = await taskService.removeFollowers(req.params.task_gid, req.body);
        res.status(200).json({ data: task });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

// Search tasks in workspace
exports.searchTasksInWorkspace = async (req, res) => {
    try {
        const tasks = await taskService.searchTasksInWorkspace(req.params.workspace_gid, req.query);
        res.status(200).json({ data: tasks });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

