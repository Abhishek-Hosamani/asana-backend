const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

let cachedDb = null;

const COLLECTIONS = [
    "accessrequests",
    "allocations",
    "attachments",
    "auditlogevents",
    "batches",
    "budgets",
    "customfields",
    "customfieldsettings",
    "customtypes",
    "events",
    "exports",
    "goals",
    "goalrelationships",
    "jobs",
    "memberships",
    "organizationexports",
    "portfolios",
    "portfoliomemberships",
    "projects",
    "projectbriefs",
    "projectmemberships",
    "projectstatuses",
    "projecttemplates",
    "rates",
    "reactions",
    "rules",
    "sections",
    "statusupdates",
    "stories",
    "tags",
    "tasks",
    "tasktemplates",
    "teams",
    "teammemberships",
    "timeperiods",
    "timetrackingentries",
    "users",
    "usertasklists",
    "webhooks",
    "workspaces",
    "workspacememberships"
];

const connectDB = async () => {
    if (cachedDb) {
        return cachedDb;
    }

    const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/asana_clone";
    if (!mongoUri) {
        throw new Error("MONGO_URI is not set in the environment");
    }

    await mongoose.connect(mongoUri);

    cachedDb = mongoose.connection.db;

    // Ensure base collections exist up-front so service lookups never race on creation.
    const existing = await cachedDb.listCollections().toArray();
    const existingNames = new Set(existing.map((c) => c.name));
    for (const name of COLLECTIONS) {
        if (!existingNames.has(name)) {
            await cachedDb.createCollection(name);
        }
    }

    return cachedDb;
};

const getDb = () => {
    if (!cachedDb) {
        throw new Error("Database connection not initialized. Call connectDB first.");
    }
    return cachedDb;
};

const getCollection = (name) => {
    return getDb().collection(name);
};

const toObjectId = (id) => {
    if (!id) {
        return null;
    }
    try {
        return new mongoose.Types.ObjectId(id);
    } catch {
        return null;
    }
};

const formatDocument = (doc) => {
    if (!doc) {
        return null;
    }

    const { _id, __v, updatedAt, ...rest } = doc;
    return {
        ...rest,
        gid: _id?.toString()
    };
};

module.exports = {
    connectDB,
    getDb,
    getCollection,
    toObjectId,
    formatDocument
};

