const mongoose = require("mongoose");

// User Task List model for Asana-like system
const userTaskListSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "user_task_list"
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    owner: {
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String
    },
    owner_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    workspace: {
        gid: String,
        resource_type: { type: String, default: "workspace" },
        name: String
    },
    workspace_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Workspace"
    }
}, {
    timestamps: true
});

userTaskListSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
userTaskListSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("UserTaskList", userTaskListSchema);

