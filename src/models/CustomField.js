const mongoose = require("mongoose");

// Custom Field model for Asana-like system
const customFieldSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "custom_field"
    },
    resource_subtype: {
        type: String,
        enum: ["text", "number", "enum", "multi_enum", "date", "people"],
        required: true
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
    type: {
        type: String,
        enum: ["text", "number", "enum", "multi_enum", "date", "people"],
        required: true
    },
    enum_options: [{
        gid: String,
        resource_type: { type: String, default: "enum_option" },
        name: String,
        enabled: Boolean,
        color: String
    }],
    enum_value: {
        gid: String,
        resource_type: { type: String, default: "enum_option" },
        name: String,
        enabled: Boolean,
        color: String
    },
    multi_enum_values: [{
        gid: String,
        resource_type: { type: String, default: "enum_option" },
        name: String,
        enabled: Boolean,
        color: String
    }],
    enabled: {
        type: Boolean,
        default: true
    },
    number_value: {
        type: Number,
        default: null
    },
    precision: {
        type: Number,
        default: 0
    },
    format: {
        type: String,
        enum: ["none", "currency", "percentage", "custom", "duration"],
        default: "none"
    },
    currency_code: {
        type: String,
        default: null
    },
    custom_label: {
        type: String,
        default: null
    },
    custom_label_position: {
        type: String,
        enum: ["prefix", "suffix"],
        default: "suffix"
    },
    text_value: {
        type: String,
        default: null
    },
    date_value: {
        date: Date,
        date_time: Date
    },
    display_value: {
        type: String,
        default: null
    },
    workspace: {
        gid: String,
        resource_type: { type: String, default: "workspace" },
        name: String
    },
    workspace_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Workspace"
    },
    has_notifications_enabled: {
        type: Boolean,
        default: false
    },
    is_global_to_workspace: {
        type: Boolean,
        default: false
    },
    people_value: [{
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String
    }],
    people_value_refs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    created_at: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

customFieldSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
customFieldSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("CustomField", customFieldSchema);

