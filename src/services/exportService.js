const { wrapCollection } = require("../utils/collectionWrapper");

const exportsCollection = wrapCollection("exports");

// Initiate a graph export
exports.initiateGraphExport = async (exportData) => {
    const exportRecord = await exportsCollection.insert({
        ...exportData,
        export_type: "graph",
        state: "pending"
    });
    return exportRecord;
};

// Initiate a resource export
exports.initiateResourceExport = async (exportData) => {
    const exportRecord = await exportsCollection.insert({
        ...exportData,
        export_type: "resource",
        state: "pending"
    });
    return exportRecord;
};

// Get export by ID
exports.getExportById = async (exportId) => {
    return await exportsCollection.findById(exportId);
};

