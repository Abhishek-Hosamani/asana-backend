const { wrapCollection } = require("../utils/collectionWrapper");
const workspaces = wrapCollection("workspaces");
const users = wrapCollection("users");
// Get workspaces with filters
exports.getWorkspaces = async (filters) => {
    const query = {};

    const limit = parseInt(filters.limit) || 20;
    const offset = parseInt(filters.offset) || 0;

    return await workspaces.find(query, { limit, skip: offset });
};
// Get workspace by ID
exports.getWorkspaceById = async (workspaceId) => {
    return await workspaces.findById(workspaceId);
};

// Update a workspace (only name, matching Asana behavior)
exports.updateWorkspace = async (workspaceId, data) => {
    const payloadData = data && data.data ? data.data : data;
    const name = payloadData && payloadData.name;

    if (!name) {
        throw new Error("Workspace name is required");
    }

    const existing = await workspaces.findById(workspaceId);
    if (!existing) {
        return null;
    }

    await workspaces.updateById(workspaceId, { name });
    return await workspaces.findById(workspaceId);
};

// Create a workspace
exports.createWorkspace = async (data) => {
    const payloadData = data && data.data ? data.data : data;
    const name = payloadData && payloadData.name;

    if (!name) {
        throw new Error("Workspace name is required");
    }

    const payload = {
        name,
        resource_type: payloadData.resource_type || "workspace",
        is_organization: Boolean(payloadData.is_organization),
        email_domains: Array.isArray(payloadData.email_domains) ? payloadData.email_domains : []
    };

    return await workspaces.insert(payload);
};

// Add user to workspace
exports.addUser = async (workspaceId, data) => {
    const workspace = await workspaces.findById(workspaceId);
    if (!workspace) {
        throw new Error("Workspace not found");
    }

    // Try to find the user by gid first, then by email to mirror Asana's lookup.
    let user = await users.findById(data.user);
    if (!user) {
        user = await users.findOne({ email: data.user });
    }
    if (!user) {
        user = await users.insert({
            email: data.user,
            name: data.user,
            workspaces: [],
            resource_type: "user"
        });
    }

    const workspaceExists = user.workspaces.some(w => w.gid === workspaceId);
    if (!workspaceExists) {
        user.workspaces.push({
            gid: workspace.gid,
            resource_type: workspace.resource_type || "workspace",
            name: workspace.name,
            photo: null
        });
        await users.updateById(user.gid, { workspaces: user.workspaces });
    }
    // The returned user object should match the specified shape.
    return {
        user: {
            gid: user.gid,
            resource_type: "user",
            name: user.name || "",
            email: user.email,
            photo: user.photo || null
        }
    };
};

// Remove user from workspace
exports.removeUser = async (workspaceId, data) => {
    const user = await users.findById(data.user);
    if (!user) {
        throw new Error("User not found");
    }

    user.workspaces = user.workspaces.filter(w => w.gid !== workspaceId);
    await users.updateById(user.gid, { workspaces: user.workspaces });

    return { success: true };
};

