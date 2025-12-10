const mongoose = require("mongoose");

// Rate model for Asana-like system
const rateSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "rate"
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
    project: {
        gid: String,
        resource_type: { type: String, default: "project" },
        name: String
    },
    project_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Project"
    },
    rate: {
        type: Number,
        required: true,
        default: 0
    },
    currency_code: {
        type: String,
        default: "USD"
    },
    unit: {
        type: String,
        enum: ["hour", "day", "month"],
        default: "hour"
    }
}, {
    timestamps: true
});

rateSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
rateSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Rate", rateSchema);

