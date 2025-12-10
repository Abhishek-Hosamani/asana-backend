const mongoose = require("mongoose");

// Time Tracking Entry model for Asana-like system
const timeTrackingEntrySchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "time_tracking_entry"
    },
    task: {
        gid: String,
        resource_type: { type: String, default: "task" },
        name: String
    },
    task_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Task"
    },
    duration_minutes: {
        type: Number,
        required: true,
        default: 0
    },
    entered_on: {
        type: Date,
        required: true,
        default: Date.now
    },
    created_by: {
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String
    },
    created_by_ref: {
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

timeTrackingEntrySchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
timeTrackingEntrySchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("TimeTrackingEntry", timeTrackingEntrySchema);

