const mongoose = require("mongoose");

// Job model for Asana-like system
const jobSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "job"
    },
    resource_subtype: {
        type: String,
        enum: ["duplicate_task", "duplicate_project"],
        required: true
    },
    status: {
        type: String,
        enum: ["not_started", "in_progress", "completed", "failed"],
        default: "not_started"
    },
    new_task: {
        gid: String,
        resource_type: { type: String, default: "task" },
        name: String
    },
    new_project: {
        gid: String,
        resource_type: { type: String, default: "project" },
        name: String
    },
    new_task_template: {
        gid: String,
        resource_type: { type: String, default: "task_template" },
        name: String
    },
    new_project_template: {
        gid: String,
        resource_type: { type: String, default: "project_template" },
        name: String
    }
}, {
    timestamps: true
});

jobSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
jobSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Job", jobSchema);

