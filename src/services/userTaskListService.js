const { wrapCollection } = require("../utils/collectionWrapper");

const userTaskLists = wrapCollection("usertasklists");

// Get a user task list by ID
exports.getUserTaskListById = async (taskListId) => {
    return await userTaskLists.findById(taskListId);
};

// Get a user's task list
exports.getUserTaskList = async (userId, workspaceId) => {
    const query = { "owner.gid": userId };
    
    if (workspaceId) {
        query["workspace.gid"] = workspaceId;
    }
    
    return await userTaskLists.findOne(query);
};

