const mongoose = require("mongoose");

// Task Template model for Asana-like system
const taskTemplateSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "task_template"
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    template: {
        gid: String,
        resource_type: { type: String, default: "project_template" },
        name: String
    }
}, {
    timestamps: true
});

taskTemplateSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
taskTemplateSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("TaskTemplate", taskTemplateSchema);

