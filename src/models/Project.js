const mongoose = require("mongoose");

// Project model for Asana-like system
const projectSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "project"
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
    color: {
        type: String,
        default: null
    },
    archived: {
        type: Boolean,
        default: false
    },
    public: {
        type: Boolean,
        default: true
    },
    owner: {
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String
    },
    owner_ref: {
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
    team: {
        gid: String,
        resource_type: { type: String, default: "team" },
        name: String
    },
    team_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team"
    },
    due_date: {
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
    current_status: {
        gid: String,
        resource_type: { type: String, default: "project_status" },
        title: String,
        text: String,
        color: String,
        created_by: {
            gid: String,
            resource_type: { type: String, default: "user" },
            name: String
        }
    },
    current_status_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ProjectStatus"
    },
    current_status_created_by_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    custom_field_settings: [{
        gid: String,
        resource_type: { type: String, default: "custom_field_setting" },
        custom_field: {
            gid: String,
            resource_type: { type: String, default: "custom_field" },
            name: String
        }
    }],
    custom_field_refs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "CustomField"
    }],
    default_view: {
        type: String,
        enum: ["list", "board", "calendar", "timeline", "gantt"],
        default: "list"
    },
    followers: [{
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String
    }],
    follower_refs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    icon: {
        type: String,
        default: null
    },
    permalink_url: {
        type: String,
        default: ""
    }
}, {
    timestamps: true
});

projectSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
projectSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Project", projectSchema);

