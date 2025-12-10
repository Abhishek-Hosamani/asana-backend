const mongoose = require("mongoose");

// Status Update model for Asana-like system
const statusUpdateSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "status_update"
    },
    resource_subtype: {
        type: String,
        enum: ["project_status_update", "goal_status_update", "portfolio_status_update"],
        default: "project_status_update"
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
    status_type: {
        type: String,
        enum: ["on_track", "at_risk", "off_track", "on_hold", "complete", "achieved", "partial", "missed", "dropped"],
        required: true
    },
    author: {
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String
    },
    parent: {
        gid: String,
        resource_type: String, // can be "project", "goal", "portfolio"
        name: String
    },
    hearted: {
        type: Boolean,
        default: false
    },
    hearts: [{
        gid: String,
        user: {
            gid: String,
            resource_type: { type: String, default: "user" },
            name: String
        }
    }],
    liked: {
        type: Boolean,
        default: false
    },
    likes: [{
        gid: String,
        user: {
            gid: String,
            resource_type: { type: String, default: "user" },
            name: String
        }
    }],
    num_hearts: {
        type: Number,
        default: 0
    },
    num_likes: {
        type: Number,
        default: 0
    },
    created_at: {
        type: Date,
        default: Date.now
    },
    modified_at: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

statusUpdateSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
statusUpdateSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("StatusUpdate", statusUpdateSchema);

