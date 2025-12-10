const mongoose = require("mongoose");

// Task model for Asana-like system
const taskSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "task"
    },
    resource_subtype: {
        type: String,
        enum: ["default_task", "milestone", "section", "approval"],
        default: "default_task"
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    notes: {
        type: String,
        default: ""
    },
    html_notes: {
        type: String,
        default: ""
    },
    completed: {
        type: Boolean,
        default: false
    },
    completed_at: {
        type: Date,
        default: null
    },
    completed_by: {
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String
    },
    completed_by_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    assignee: {
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String
    },
    assignee_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    assignee_status: {
        type: String,
        enum: ["inbox", "today", "upcoming", "later"],
        default: "inbox"
    },
    due_at: {
        type: Date,
        default: null
    },
    due_on: {
        type: Date,
        default: null
    },
    start_on: {
        type: Date,
        default: null
    },
    start_at: {
        type: Date,
        default: null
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
    projects: [{
        gid: String,
        resource_type: { type: String, default: "project" },
        name: String
    }],
    project_refs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project"
    }],
    memberships: [{
        project: {
            gid: String,
            resource_type: { type: String, default: "project" },
            name: String
        },
        section: {
            gid: String,
            resource_type: { type: String, default: "section" },
            name: String
        }
    }],
    membership_project_refs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project"
    }],
    membership_section_refs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Section"
    }],
    tags: [{
        gid: String,
        resource_type: { type: String, default: "tag" },
        name: String
    }],
    tag_refs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tag"
    }],
    followers: [{
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String
    }],
    follower_refs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    parent: {
        gid: String,
        resource_type: { type: String, default: "task" },
        name: String
    },
    parent_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Task"
    },
    custom_fields: [{
        gid: String,
        resource_type: { type: String, default: "custom_field" },
        name: String,
        type: String,
        display_value: String,
        enabled: Boolean
    }],
    dependencies: [{
        gid: String,
        resource_type: { type: String, default: "task" },
        name: String
    }],
    dependency_refs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Task"
    }],
    dependents: [{
        gid: String,
        resource_type: { type: String, default: "task" },
        name: String
    }],
    dependent_refs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Task"
    }],
    external: {
        data: String,
        gid: String
    },
    hearted: {
        type: Boolean,
        default: false
    },
    hearts: [{
        gid: String,
        user: {
            gid: String,
            resource_type: { type: String, default: "user" },
            name: String
        }
    }],
    heart_user_refs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    liked: {
        type: Boolean,
        default: false
    },
    likes: [{
        gid: String,
        user: {
            gid: String,
            resource_type: { type: String, default: "user" },
            name: String
        }
    }],
    like_user_refs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    num_hearts: {
        type: Number,
        default: 0
    },
    num_likes: {
        type: Number,
        default: 0
    },
    num_subtasks: {
        type: Number,
        default: 0
    },
    permalink_url: {
        type: String,
        default: ""
    },
    approval_status: {
        type: String,
        enum: ["pending", "approved", "rejected", "changes_requested"],
        default: "pending"
    },
    actual_time_minutes: {
        type: Number,
        default: null
    }
}, {
    timestamps: true
});

taskSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
taskSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Task", taskSchema);

