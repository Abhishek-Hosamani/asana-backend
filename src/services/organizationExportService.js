const { wrapCollection } = require("../utils/collectionWrapper");

const organizationExports = wrapCollection("organizationexports");

// Create an organization export request
exports.createOrganizationExport = async (exportData) => {
    return await organizationExports.insert({
        ...exportData,
        state: "pending"
    });
};

// Get details on an org export request
exports.getOrganizationExportById = async (exportId) => {
    return await organizationExports.findById(exportId);
};

