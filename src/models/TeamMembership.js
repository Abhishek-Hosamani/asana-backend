const mongoose = require("mongoose");

// Team Membership model for Asana-like system
const teamMembershipSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "team_membership"
    },
    user: {
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String
    },
    user_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    team: {
        gid: String,
        resource_type: { type: String, default: "team" },
        name: String
    },
    team_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team"
    },
    is_admin: {
        type: Boolean,
        default: false
    },
    is_guest: {
        type: Boolean,
        default: false
    },
    is_limited_access: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

teamMembershipSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
teamMembershipSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("TeamMembership", teamMembershipSchema);

