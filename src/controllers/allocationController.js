const allocationService = require("../services/allocationService");

exports.getAllocation = async (req, res) => {
    try {
        const allocation = await allocationService.getAllocationById(req.params.allocation_gid);
        if (!allocation) {
            return res.status(404).json({ errors: [{ message: "Allocation not found" }] });
        }
        res.status(200).json({ data: allocation });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.updateAllocation = async (req, res) => {
    try {
        const allocation = await allocationService.updateAllocation(req.params.allocation_gid, req.body);
        if (!allocation) {
            return res.status(404).json({ errors: [{ message: "Allocation not found" }] });
        }
        res.status(200).json({ data: allocation });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

exports.deleteAllocation = async (req, res) => {
    try {
        const result = await allocationService.deleteAllocation(req.params.allocation_gid);
        if (!result) {
            return res.status(404).json({ errors: [{ message: "Allocation not found" }] });
        }
        res.status(200).json({ data: {} });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.getAllocations = async (req, res) => {
    try {
        const allocations = await allocationService.getAllocations(req.query);
        res.status(200).json({ data: allocations });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.createAllocation = async (req, res) => {
    try {
        const allocation = await allocationService.createAllocation(req.body);
        res.status(201).json({ data: allocation });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

