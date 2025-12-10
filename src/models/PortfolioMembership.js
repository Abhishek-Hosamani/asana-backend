const mongoose = require("mongoose");

// Portfolio Membership model for Asana-like system
const portfolioMembershipSchema = new mongoose.Schema({
    resource_type: {
        type: String,
        default: "portfolio_membership"
    },
    user: {
        gid: String,
        resource_type: { type: String, default: "user" },
        name: String
    },
    portfolio: {
        gid: String,
        resource_type: { type: String, default: "portfolio" },
        name: String
    }
}, {
    timestamps: true
});

portfolioMembershipSchema.virtual("gid").get(function () {
    return this._id.toString();
});

// Set toJSON options
portfolioMembershipSchema.set("toJSON", {
    virtuals: true,
    transform: function (doc, ret) {
        ret.gid = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        delete ret.updatedAt;
        return ret;
    }
});

module.exports = mongoose.model("PortfolioMembership", portfolioMembershipSchema);

