const mongoose = require("mongoose");

// Audit Log Event model for Asana-like system
const auditLogEventSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "audit_log_event"
    },
    event_type: {
        type: String,
        required: true
    },
    event_category: {
        type: String,
        enum: ["user", "project", "task", "workspace", "team", "deletion", "login", "access"],
        default: "user"
    },
    actor: {
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String,
        email: String
    },
    resource: {
        gid: String,
        resource_type: String,
        name: String
    },
    context: {
        api_authentication_method: String,
        client_ip_address: String,
        oauth_app_name: String,
        context_type: String
    },
    details: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    },
    created_at: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

auditLogEventSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
auditLogEventSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("AuditLogEvent", auditLogEventSchema);

