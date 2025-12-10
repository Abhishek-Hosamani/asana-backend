const mongoose = require("mongoose");

// Export model for Asana-like system
const exportSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "export"
    },
    export_type: {
        type: String,
        enum: ["graph", "resource"],
        required: true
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
    workspace: {
        gid: String,
        resource_type: { type: String, default: "workspace" },
        name: String
    },
    resource: {
        gid: String,
        resource_type: String,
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

exportSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
exportSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Export", exportSchema);

