const mongoose = require("mongoose");

// Budget model for Asana-like system
const budgetSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "budget"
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
    time_period: {
        gid: String,
        resource_type: { type: String, default: "time_period" },
        display_name: String
    },
    time_period_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "TimePeriod"
    },
    amount: {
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
        enum: ["hours", "currency"],
        default: "hours"
    },
    allocated: {
        type: Number,
        default: 0
    },
    remaining: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

budgetSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
budgetSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Budget", budgetSchema);

