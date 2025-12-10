const mongoose = require("mongoose");

// User model for Asana-like system
const userSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "user"
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    photo: {
        image_21x21: String,
        image_27x27: String,
        image_36x36: String,
        image_60x60: String,
        image_128x128: String
    },
    workspaces: [{
        gid: String,
        resource_type: { type: String, default: "workspace" },
        name: String
    }]
}, {
    timestamps: true
});

userSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
userSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("User", userSchema);

