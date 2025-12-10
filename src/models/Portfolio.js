const mongoose = require("mongoose");

// Portfolio model for Asana-like system
const portfolioSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "portfolio"
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    color: {
        type: String,
        default: null
    },
    owner: {
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String
    },
    workspace: {
        gid: String,
        resource_type: { type: String, default: "workspace" },
        name: String
    },
    members: [{
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String
    }],
    custom_field_settings: [{
        gid: String,
        resource_type: { type: String, default: "custom_field_setting" },
        custom_field: {
            gid: String,
            resource_type: { type: String, default: "custom_field" },
            name: String
        }
    }],
    public: {
        type: Boolean,
        default: false
    },
    permalink_url: {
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

portfolioSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
portfolioSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Portfolio", portfolioSchema);

