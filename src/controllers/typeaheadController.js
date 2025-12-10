const typeaheadService = require("../services/typeaheadService");

exports.getTypeahead = async (req, res) => {
    try {
        const results = await typeaheadService.getTypeahead(req.query);
        res.status(200).json({ data: results });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

