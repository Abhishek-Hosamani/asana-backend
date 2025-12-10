const userTaskListService = require("../services/userTaskListService");

// Get a user task list
exports.getUserTaskList = async (req, res) => {
    try {
        const taskList = await userTaskListService.getUserTaskListById(req.params.user_task_list_gid);
        if (!taskList) {
            return res.status(404).json({ errors: [{ message: "User task list not found" }] });
        }
        res.status(200).json({ data: taskList });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get a user's task list
exports.getUsersTaskList = async (req, res) => {
    try {
        const taskList = await userTaskListService.getUserTaskList(req.params.user_gid, req.query.workspace);
        if (!taskList) {
            return res.status(404).json({ errors: [{ message: "User task list not found" }] });
        }
        res.status(200).json({ data: taskList });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

