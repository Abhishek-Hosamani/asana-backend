const mongoose = require("mongoose");

// Batch model for Asana-like system (Batch API requests)
const batchSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "batch"
    },
    requests: [{
        relative_path: {
            type: String,
            required: true
        },
        method: {
            type: String,
            enum: ["GET", "POST", "PUT", "DELETE"],
            required: true
        },
        body: {
            type: mongoose.Schema.Types.Mixed,
            default: null
        },
        options: {
            type: mongoose.Schema.Types.Mixed,
            default: {}
        }
    }],
    responses: [{
        status_code: Number,
        headers: mongoose.Schema.Types.Mixed,
        body: mongoose.Schema.Types.Mixed
    }],
    status: {
        type: String,
        enum: ["pending", "processing", "completed", "failed"],
        default: "pending"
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
    },
    completed_at: {
        type: Date,
        default: null
    }
}, {
    timestamps: true
});

batchSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
batchSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Batch", batchSchema);

