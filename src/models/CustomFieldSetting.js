const mongoose = require("mongoose");

// Custom Field Setting model for Asana-like system
const customFieldSettingSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "custom_field_setting"
    },
    custom_field: {
        gid: String,
        resource_type: { type: String, default: "custom_field" },
        name: String,
        type: String
    },
    is_important: {
        type: Boolean,
        default: false
    },
    parent: {
        gid: String,
        resource_type: String, // can be "project", "portfolio", "goal"
        name: String
    },
    project: {
        gid: String,
        resource_type: { type: String, default: "project" },
        name: String
    }
}, {
    timestamps: true
});

customFieldSettingSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
customFieldSettingSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("CustomFieldSetting", customFieldSettingSchema);

