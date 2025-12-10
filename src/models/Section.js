const mongoose = require("mongoose");

// Section model for Asana-like system
const sectionSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "section"
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    project: {
        gid: String,
        resource_type: { type: String, default: "project" },
        name: String
    },
    created_at: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

sectionSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
sectionSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Section", sectionSchema);

