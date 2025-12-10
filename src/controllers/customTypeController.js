const customTypeService = require("../services/customTypeService");

// Get all custom types associated with an object
exports.getCustomTypes = async (req, res) => {
    try {
        const customTypes = await customTypeService.getCustomTypes(req.query);
        res.status(200).json({ data: customTypes });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

// Get a custom type
exports.getCustomType = async (req, res) => {
    try {
        const customType = await customTypeService.getCustomTypeById(req.params.custom_type_gid);
        if (!customType) {
            return res.status(404).json({ errors: [{ message: "Custom type not found" }] });
        }
        res.status(200).json({ data: customType });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

