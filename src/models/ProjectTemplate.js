const mongoose = require("mongoose");

// Project Template model for Asana-like system
const projectTemplateSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "project_template"
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        default: ""
    },
    html_description: {
        type: String,
        default: ""
    },
    public: {
        type: Boolean,
        default: true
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
    team: {
        gid: String,
        resource_type: { type: String, default: "team" },
        name: String
    },
    team_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Team"
    },
    requested_dates: [{
        name: String,
        description: String
    }],
    color: {
        type: String,
        default: null
    }
}, {
    timestamps: true
});

projectTemplateSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
projectTemplateSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("ProjectTemplate", projectTemplateSchema);

