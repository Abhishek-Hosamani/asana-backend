const mongoose = require("mongoose");

// Tag model for Asana-like system
const tagSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "tag"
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
    notes: {
        type: String,
        default: ""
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

tagSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
tagSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Tag", tagSchema);

