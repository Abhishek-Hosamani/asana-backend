const mongoose = require("mongoose");

// Project Brief model for Asana-like system
const projectBriefSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "project_brief"
    },
    title: {
        type: String,
        default: ""
    },
    text: {
        type: String,
        default: ""
    },
    html_text: {
        type: String,
        default: ""
    },
    project: {
        gid: String,
        resource_type: { type: String, default: "project" },
        name: String
    },
    permalink_url: {
        type: String,
        default: ""
    }
}, {
    timestamps: true
});

projectBriefSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
projectBriefSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("ProjectBrief", projectBriefSchema);

