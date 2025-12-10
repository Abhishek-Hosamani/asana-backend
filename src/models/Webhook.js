const mongoose = require("mongoose");

// Webhook model for Asana-like system
const webhookSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "webhook"
    },
    resource: {
        gid: String,
        resource_type: String, // can be "task", "project", "story", etc.
        name: String
    },
    target: {
        type: String,
        required: true
    },
    active: {
        type: Boolean,
        default: true
    },
    filters: [{
        resource_type: String,
        resource_subtype: String,
        action: String
    }],
    last_success_at: {
        type: Date,
        default: null
    },
    last_failure_at: {
        type: Date,
        default: null
    },
    last_failure_content: {
        type: String,
        default: null
    },
    created_at: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

webhookSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
webhookSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Webhook", webhookSchema);

