const mongoose = require("mongoose");

// Reaction model for Asana-like system
const reactionSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "reaction"
    },
    emoji: {
        type: String,
        required: true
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
    created_at: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

reactionSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
reactionSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Reaction", reactionSchema);

