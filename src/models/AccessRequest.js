const mongoose = require("mongoose");

// Access Request model for Asana-like system
const accessRequestSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "access_request"
    },
    resource: {
        gid: String,
        resource_type: String,
        name: String
    },
    requestor: {
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String,
        email: String
    },
    requestor_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    approver: {
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String,
        email: String
    },
    approver_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    status: {
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending"
    },
    access_type: {
        type: String,
        enum: ["view", "edit", "admin"],
        default: "view"
    },
    message: {
        type: String,
        default: ""
    },
    created_at: {
        type: Date,
        default: Date.now
    },
    resolved_at: {
        type: Date,
        default: null
    }
}, {
    timestamps: true
});

accessRequestSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
accessRequestSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("AccessRequest", accessRequestSchema);

