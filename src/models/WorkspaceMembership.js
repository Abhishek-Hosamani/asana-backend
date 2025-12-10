const mongoose = require("mongoose");

// Workspace Membership model for Asana-like system
const workspaceMembershipSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "workspace_membership"
    },
    user: {
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String
    },
    user_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    workspace: {
        gid: String,
        resource_type: { type: String, default: "workspace" },
        name: String
    },
    workspace_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Workspace"
    },
    is_admin: {
        type: Boolean,
        default: false
    },
    is_guest: {
        type: Boolean,
        default: false
    },
    user_task_list: {
        gid: String,
        resource_type: { type: String, default: "user_task_list" },
        name: String
    },
    user_task_list_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "UserTaskList"
    },
    vacation_dates: {
        start_on: Date,
        end_on: Date
    },
    is_active: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

workspaceMembershipSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
workspaceMembershipSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("WorkspaceMembership", workspaceMembershipSchema);

