const express = require("express");
const dotenv = require("dotenv");
const { connectDB } = require("./src/config/mongoConfig");

// Import routes
const taskRoutes = require("./src/routes/task");
const projectRoutes = require("./src/routes/project");
const userRoutes = require("./src/routes/user");
const workspaceRoutes = require("./src/routes/workspace");
const sectionRoutes = require("./src/routes/section");
const teamRoutes = require("./src/routes/team");
const tagRoutes = require("./src/routes/tag");
const portfolioRoutes = require("./src/routes/portfolio");
const goalRoutes = require("./src/routes/goal");
const storyRoutes = require("./src/routes/story");
const attachmentRoutes = require("./src/routes/attachment");
const customFieldRoutes = require("./src/routes/customField");
const statusUpdateRoutes = require("./src/routes/statusUpdate");
const webhookRoutes = require("./src/routes/webhook");
const allocationRoutes = require("./src/routes/allocation");
const budgetRoutes = require("./src/routes/budget");
const eventRoutes = require("./src/routes/event");
const projectStatusRoutes = require("./src/routes/projectStatus");
const reactionRoutes = require("./src/routes/reaction");
const jobRoutes = require("./src/routes/job");
const membershipRoutes = require("./src/routes/membership");
const portfolioMembershipRoutes = require("./src/routes/portfolioMembership");
const projectMembershipRoutes = require("./src/routes/projectMembership");
const teamMembershipRoutes = require("./src/routes/teamMembership");
const workspaceMembershipRoutes = require("./src/routes/workspaceMembership");
const rateRoutes = require("./src/routes/rate");
const batchRoutes = require("./src/routes/batch");
const typeaheadRoutes = require("./src/routes/typeahead");
const customFieldSettingRoutes = require("./src/routes/customFieldSetting");

// New routes
const accessRequestRoutes = require("./src/routes/accessRequest");
const auditLogRoutes = require("./src/routes/auditLog");
const customTypeRoutes = require("./src/routes/customType");
const exportRoutes = require("./src/routes/export");
const goalRelationshipRoutes = require("./src/routes/goalRelationship");
const organizationExportRoutes = require("./src/routes/organizationExport");
const projectBriefRoutes = require("./src/routes/projectBrief");
const projectTemplateRoutes = require("./src/routes/projectTemplate");
const ruleRoutes = require("./src/routes/rule");
const timePeriodRoutes = require("./src/routes/timePeriod");
const timeTrackingRoutes = require("./src/routes/timeTracking");
const userTaskListRoutes = require("./src/routes/userTaskList");

dotenv.config();
const app = express();
const mongoUri = process.env.MONGO_URI;

// Middleware
app.use(express.json());

// API Routes - Following Asana API structure
app.use("/api/1.0/tasks", taskRoutes);
app.use("/api/1.0/projects", projectRoutes);
app.use("/api/1.0/users", userRoutes);
app.use("/api/1.0/workspaces", workspaceRoutes);
app.use("/api/1.0/sections", sectionRoutes);
app.use("/api/1.0/teams", teamRoutes);
app.use("/api/1.0/tags", tagRoutes);
app.use("/api/1.0/portfolios", portfolioRoutes);
app.use("/api/1.0/goals", goalRoutes);
app.use("/api/1.0/stories", storyRoutes);
app.use("/api/1.0/attachments", attachmentRoutes);
app.use("/api/1.0/custom_fields", customFieldRoutes);
app.use("/api/1.0/status_updates", statusUpdateRoutes);
app.use("/api/1.0/webhooks", webhookRoutes);
app.use("/api/1.0/allocations", allocationRoutes);
app.use("/api/1.0/budgets", budgetRoutes);
app.use("/api/1.0/events", eventRoutes);
app.use("/api/1.0/project_statuses", projectStatusRoutes);
app.use("/api/1.0/reactions", reactionRoutes);
app.use("/api/1.0/jobs", jobRoutes);
app.use("/api/1.0/memberships", membershipRoutes);
app.use("/api/1.0/portfolio_memberships", portfolioMembershipRoutes);
app.use("/api/1.0/project_memberships", projectMembershipRoutes);
app.use("/api/1.0/team_memberships", teamMembershipRoutes);
app.use("/api/1.0/workspace_memberships", workspaceMembershipRoutes);
app.use("/api/1.0/rates", rateRoutes);
app.use("/api/1.0/batch", batchRoutes);
app.use("/api/1.0/typeahead", typeaheadRoutes);
app.use("/api/1.0", customFieldSettingRoutes);

// New API Routes
app.use("/api/1.0/access_requests", accessRequestRoutes);
app.use("/api/1.0/audit_log_api/audit_log_events", auditLogRoutes);
app.use("/api/1.0/custom_types", customTypeRoutes);
app.use("/api/1.0/exports", exportRoutes);
app.use("/api/1.0/goal_relationships", goalRelationshipRoutes);
app.use("/api/1.0/organization_exports", organizationExportRoutes);
app.use("/api/1.0/project_briefs", projectBriefRoutes);
app.use("/api/1.0/project_templates", projectTemplateRoutes);
app.use("/api/1.0/rules", ruleRoutes);
app.use("/api/1.0/time_periods", timePeriodRoutes);
app.use("/api/1.0/time_tracking_entries", timeTrackingRoutes);
app.use("/api/1.0/user_task_lists", userTaskListRoutes);

// Root endpoint
app.get("/", (req, res) => {
    res.json({
        message: "Asana-like API Server",
        version: "1.0",
        endpoints: {
            access_requests: "/api/1.0/access_requests",
            allocations: "/api/1.0/allocations",
            attachments: "/api/1.0/attachments",
            audit_log_events: "/api/1.0/audit_log_api/audit_log_events",
            batch: "/api/1.0/batch",
            budgets: "/api/1.0/budgets",
            custom_fields: "/api/1.0/custom_fields",
            custom_field_settings: "/api/1.0/projects/:project_gid/custom_field_settings",
            custom_types: "/api/1.0/custom_types",
            events: "/api/1.0/events",
            exports: "/api/1.0/exports",
            goal_relationships: "/api/1.0/goal_relationships",
            goals: "/api/1.0/goals",
            jobs: "/api/1.0/jobs",
            memberships: "/api/1.0/memberships",
            organization_exports: "/api/1.0/organization_exports",
            portfolio_memberships: "/api/1.0/portfolio_memberships",
            portfolios: "/api/1.0/portfolios",
            project_briefs: "/api/1.0/project_briefs",
            project_memberships: "/api/1.0/project_memberships",
            project_statuses: "/api/1.0/project_statuses",
            project_templates: "/api/1.0/project_templates",
            projects: "/api/1.0/projects",
            rates: "/api/1.0/rates",
            reactions: "/api/1.0/reactions",
            rules: "/api/1.0/rules",
            sections: "/api/1.0/sections",
            status_updates: "/api/1.0/status_updates",
            stories: "/api/1.0/stories",
            tags: "/api/1.0/tags",
            tasks: "/api/1.0/tasks",
            team_memberships: "/api/1.0/team_memberships",
            teams: "/api/1.0/teams",
            time_periods: "/api/1.0/time_periods",
            time_tracking_entries: "/api/1.0/time_tracking_entries",
            typeahead: "/api/1.0/typeahead",
            user_task_lists: "/api/1.0/user_task_lists",
            users: "/api/1.0/users",
            webhooks: "/api/1.0/webhooks",
            workspace_memberships: "/api/1.0/workspace_memberships",
            workspaces: "/api/1.0/workspaces"
        }
    });
});

// Connect to MongoDB and start server
connectDB()
    .then(() => {
        console.log("Connected to MongoDB");
        app.listen(process.env.PORT || 3000, () => {
            console.log(`Server is running on port ${process.env.PORT || 3000}`);
        });
    })
    .catch((err) => {
        console.error("MongoDB connection failed", err);
        process.exit(1);
    });

module.exports = app;
