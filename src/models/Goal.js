const mongoose = require("mongoose");

// Goal model for Asana-like system
const goalSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "goal"
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    notes: {
        type: String,
        default: ""
    },
    html_notes: {
        type: String,
        default: ""
    },
    due_on: {
        type: Date,
        default: null
    },
    start_on: {
        type: Date,
        default: null
    },
    status: {
        type: String,
        enum: ["green", "yellow", "red", "on_track", "at_risk", "off_track", "on_hold", "complete", "missed"],
        default: "on_track"
    },
    owner: {
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String
    },
    team: {
        gid: String,
        resource_type: { type: String, default: "team" },
        name: String
    },
    workspace: {
        gid: String,
        resource_type: { type: String, default: "workspace" },
        name: String
    },
    followers: [{
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String
    }],
    time_period: {
        gid: String,
        resource_type: { type: String, default: "time_period" },
        display_name: String,
        end_on: Date,
        start_on: Date
    },
    metric: {
        resource_type: { type: String, default: "goal_metric" },
        precision: Number,
        unit: String,
        currency_code: String,
        initial_number_value: Number,
        target_number_value: Number,
        current_number_value: Number,
        current_display_value: String,
        progress_source: {
            type: String,
            enum: ["manual", "subgoal_progress", "project_task_completion", "project_milestone_completion"]
        }
    },
    liked: {
        type: Boolean,
        default: false
    },
    likes: [{
        gid: String,
        user: {
            gid: String,
            resource_type: { type: String, default: "user" },
            name: String
        }
    }],
    num_likes: {
        type: Number,
        default: 0
    },
    is_workspace_level: {
        type: Boolean,
        default: false
    },
    custom_fields: [{
        gid: String,
        resource_type: { type: String, default: "custom_field" },
        name: String,
        display_value: String
    }],
    permalink_url: {
        type: String,
        default: ""
    }
}, {
    timestamps: true
});

goalSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
goalSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Goal", goalSchema);

