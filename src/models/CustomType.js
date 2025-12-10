const mongoose = require("mongoose");

// Custom Type model for Asana-like system
const customTypeSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "custom_type"
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        default: ""
    },
    enabled: {
        type: Boolean,
        default: true
    },
    workspace: {
        gid: String,
        resource_type: { type: String, default: "workspace" },
        name: String
    },
    custom_fields: [{
        gid: String,
        resource_type: { type: String, default: "custom_field" },
        name: String
    }],
    icon_url: {
        type: String,
        default: ""
    },
    created_at: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

customTypeSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
customTypeSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("CustomType", customTypeSchema);

