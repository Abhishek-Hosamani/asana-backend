const mongoose = require("mongoose");

// Allocation model for Asana-like system
const allocationSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "allocation"
    },
    resource_subtype: {
        type: String,
        enum: ["task", "project"],
        required: true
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
    project: {
        gid: String,
        resource_type: { type: String, default: "project" },
        name: String
    },
    project_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project"
    },
    task: {
        gid: String,
        resource_type: { type: String, default: "task" },
        name: String
    },
    task_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Task"
    },
    start_on: {
        type: Date,
        required: true
    },
    due_on: {
        type: Date,
        required: true
    },
    offset: {
        type: Number,
        default: 0
    },
    duration: {
        type: Number,
        default: 0
    },
    units: {
        type: String,
        enum: ["hours", "days", "percentage"],
        default: "hours"
    },
    value: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

allocationSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
allocationSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Allocation", allocationSchema);

