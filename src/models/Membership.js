const mongoose = require("mongoose");

// Membership model for Asana-like system (generic membership)
const membershipSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "membership"
    },
    member: {
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String
    },
    member_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    parent: {
        gid: String,
        resource_type: String, // can be "project", "portfolio", "team", "workspace", "goal"
        name: String
    },
    parent_ref: {
        type: mongoose.Schema.Types.ObjectId
    },
    access_level: {
        type: String,
        enum: ["admin", "editor", "commenter", "viewer"],
        default: "editor"
    }
}, {
    timestamps: true
});

membershipSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
membershipSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Membership", membershipSchema);

