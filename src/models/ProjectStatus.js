const mongoose = require("mongoose");

// Project Status model for Asana-like system
const projectStatusSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "project_status"
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    text: {
        type: String,
        default: ""
    },
    html_text: {
        type: String,
        default: ""
    },
    color: {
        type: String,
        enum: ["green", "yellow", "red", "blue"],
        default: "green"
    },
    created_by: {
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String
    },
    created_by_ref: {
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
    created_at: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

projectStatusSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
projectStatusSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("ProjectStatus", projectStatusSchema);

