const mongoose = require("mongoose");

// Story model for Asana-like system (comments and activity feed)
const storySchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "story"
    },
    resource_subtype: {
        type: String,
        enum: ["comment_added", "comment_removed", "comment_liked", "added_to_project", "removed_from_project", "assigned", "unassigned", "completed", "uncompleted", "due_date_changed", "dependency_added", "dependency_removed", "attachment_added", "description_changed", "enum_custom_field_changed", "marked_complete", "marked_incomplete", "marked_today", "marked_upcoming", "moved", "moved_to_section", "name_changed", "notes_changed", "num_subtasks_changed", "parent_changed", "section_changed", "tagged", "untagged"],
        default: "comment_added"
    },
    text: {
        type: String,
        default: ""
    },
    html_text: {
        type: String,
        default: ""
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
    target: {
        gid: String,
        resource_type: String, // can be "task", "project", etc.
        name: String
    },
    target_ref: {
        type: mongoose.Schema.Types.ObjectId
    },
    type: {
        type: String,
        enum: ["comment", "system"],
        default: "comment"
    },
    hearted: {
        type: Boolean,
        default: false
    },
    hearts: [{
        gid: String,
        user: {
            gid: String,
            resource_type: { type: String, default: "user" },
            name: String
        }
    }],
    heart_user_refs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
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
    like_user_refs: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    num_hearts: {
        type: Number,
        default: 0
    },
    num_likes: {
        type: Number,
        default: 0
    },
    is_pinned: {
        type: Boolean,
        default: false
    },
    is_edited: {
        type: Boolean,
        default: false
    },
    previews: [{
        fallback: String,
        footer: String,
        header: String,
        header_link: String,
        html_text: String,
        text: String,
        title: String,
        title_link: String
    }],
    old_name: {
        type: String,
        default: null
    },
    new_name: {
        type: String,
        default: null
    },
    old_text_value: {
        type: String,
        default: null
    },
    new_text_value: {
        type: String,
        default: null
    },
    old_enum_value: {
        gid: String,
        name: String
    },
    new_enum_value: {
        gid: String,
        name: String
    },
    custom_field: {
        gid: String,
        resource_type: { type: String, default: "custom_field" },
        name: String
    },
    custom_field_ref: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "CustomField"
    },
    created_at: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

storySchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
storySchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("Story", storySchema);

