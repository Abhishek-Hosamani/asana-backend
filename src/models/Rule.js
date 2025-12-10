const mongoose = require("mongoose");

// Rule model for Asana-like system
const ruleSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "rule"
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    trigger: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    action: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    project: {
        gid: String,
        resource_type: { type: String, default: "project" },
        name: String
    },
    enabled: {
        type: Boolean,
        default: true
    },
    created_by: {
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String
    }
}, {
    timestamps: true
});

ruleSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
ruleSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Rule", ruleSchema);

