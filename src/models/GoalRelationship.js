const mongoose = require("mongoose");

// Goal Relationship model for Asana-like system
const goalRelationshipSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "goal_relationship"
    },
    resource_subtype: {
        type: String,
        enum: ["subgoal", "supporting_work"],
        default: "subgoal"
    },
    supporting_resource: {
        gid: String,
        resource_type: String, // can be "goal", "project", "portfolio", or "task"
        name: String
    },
    supported_goal: {
        gid: String,
        resource_type: { type: String, default: "goal" },
        name: String
    },
    contribution_weight: {
        type: Number,
        default: 1
    }
}, {
    timestamps: true
});

goalRelationshipSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
goalRelationshipSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("GoalRelationship", goalRelationshipSchema);

