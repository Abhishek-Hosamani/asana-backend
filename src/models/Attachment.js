const mongoose = require("mongoose");

// Attachment model for Asana-like system
const attachmentSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "attachment"
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    resource_subtype: {
        type: String,
        enum: ["asana", "dropbox", "gdrive", "onedrive", "box", "vimeo", "external"],
        default: "external"
    },
    created_at: {
        type: Date,
        default: Date.now
    },
    download_url: {
        type: String,
        default: null
    },
    permanent_url: {
        type: String,
        default: null
    },
    host: {
        type: String,
        enum: ["asana", "dropbox", "gdrive", "box", "vimeo", "external"],
        default: "external"
    },
    parent: {
        gid: String,
        resource_type: String, // can be "task", "project", etc.
        name: String
    },
    size: {
        type: Number,
        default: 0
    },
    view_url: {
        type: String,
        default: null
    },
    connected_to_app: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

attachmentSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
attachmentSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Attachment", attachmentSchema);

