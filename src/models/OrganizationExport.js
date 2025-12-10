const mongoose = require("mongoose");

// Organization Export model for Asana-like system
const organizationExportSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "organization_export"
    },
    state: {
        type: String,
        enum: ["pending", "started", "finished", "error"],
        default: "pending"
    },
    download_url: {
        type: String,
        default: null
    },
    organization: {
        gid: String,
        resource_type: { type: String, default: "workspace" },
        name: String
    },
    created_by: {
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String
    },
    created_at: {
        type: Date,
        default: Date.now
    },
    finished_at: {
        type: Date,
        default: null
    }
}, {
    timestamps: true
});

organizationExportSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
organizationExportSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("OrganizationExport", organizationExportSchema);

