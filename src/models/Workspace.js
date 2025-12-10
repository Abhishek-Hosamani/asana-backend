const mongoose = require("mongoose");

// Workspace model for Asana-like system
const workspaceSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "workspace"
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    is_organization: {
        type: Boolean,
        default: false
    },
    email_domains: [{
        type: String,
        lowercase: true,
        trim: true
    }]
}, {
    timestamps: false
});

workspaceSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
workspaceSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Workspace", workspaceSchema);

