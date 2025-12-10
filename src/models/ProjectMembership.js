const mongoose = require("mongoose");

// Project Membership model for Asana-like system
const projectMembershipSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "project_membership"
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
    project: {
        gid: String,
        resource_type: { type: String, default: "project" },
        name: String
    },
    project_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project"
    },
    write_access: {
        type: String,
        enum: ["full_write", "comment_only"],
        default: "full_write"
    }
}, {
    timestamps: true
});

projectMembershipSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
projectMembershipSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("ProjectMembership", projectMembershipSchema);

