const mongoose = require("mongoose");

// Event model for Asana-like system
const eventSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "event"
    },
    action: {
        type: String,
        enum: ["changed", "added", "removed", "deleted", "undeleted"],
        required: true
    },
    created_at: {
        type: Date,
        default: Date.now
    },
    parent: {
        gid: String,
        resource_type: String,
        name: String
    },
    parent_ref: {
        type: mongoose.Schema.Types.ObjectId
    },
    resource: {
        gid: String,
        resource_type: String,
        name: String
    },
    resource_ref: {
        type: mongoose.Schema.Types.ObjectId
    },
    type: {
        type: String,
        enum: ["task", "project", "story", "tag", "workspace"],
        required: true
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
    change: {
        field: String,
        action: String,
        new_value: mongoose.Schema.Types.Mixed,
        added_value: mongoose.Schema.Types.Mixed,
        removed_value: mongoose.Schema.Types.Mixed
    }
}, {
    timestamps: true
});

eventSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
eventSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Event", eventSchema);

