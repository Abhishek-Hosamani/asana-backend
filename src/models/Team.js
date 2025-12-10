const mongoose = require("mongoose");

// Team model for Asana-like system
const teamSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "team"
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
    html_description: {
        type: String,
        default: ""
    },
    organization: {
        gid: String,
        resource_type: { type: String, default: "workspace" },
        name: String
    },
    organization_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Workspace"
    },
    permalink_url: {
        type: String,
        default: ""
    },
    visibility: {
        type: String,
        enum: ["secret", "private", "public", "request_to_join"],
        default: "private"
    }
}, {
    timestamps: true
});

teamSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
teamSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Team", teamSchema);

