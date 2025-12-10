const mongoose = require("mongoose");

// Time Period model for Asana-like system
const timePeriodSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "time_period"
    },
    display_name: {
        type: String,
        required: true,
        trim: true
    },
    end_on: {
        type: Date,
        required: true
    },
    start_on: {
        type: Date,
        required: true
    },
    period: {
        type: String,
        enum: ["FY", "H1", "H2", "Q1", "Q2", "Q3", "Q4"],
        required: true
    },
    parent: {
        gid: String,
        resource_type: { type: String, default: "time_period" },
        display_name: String,
        end_on: Date,
        start_on: Date
    }
}, {
    timestamps: true
});

timePeriodSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
timePeriodSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("TimePeriod", timePeriodSchema);

