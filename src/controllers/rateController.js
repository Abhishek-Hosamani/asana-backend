const rateService = require("../services/rateService");

exports.getRates = async (req, res) => {
    try {
        const rates = await rateService.getRates(req.query);
        res.status(200).json({ data: rates });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.createRate = async (req, res) => {
    try {
        const rate = await rateService.createRate(req.body);
        res.status(201).json({ data: rate });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

exports.getRate = async (req, res) => {
    try {
        const rate = await rateService.getRateById(req.params.rate_gid);
        if (!rate) {
            return res.status(404).json({ errors: [{ message: "Rate not found" }] });
        }
        res.status(200).json({ data: rate });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

exports.updateRate = async (req, res) => {
    try {
        const rate = await rateService.updateRate(req.params.rate_gid, req.body);
        if (!rate) {
            return res.status(404).json({ errors: [{ message: "Rate not found" }] });
        }
        res.status(200).json({ data: rate });
    } catch (error) {
        res.status(400).json({ errors: [{ message: error.message }] });
    }
};

exports.deleteRate = async (req, res) => {
    try {
        const result = await rateService.deleteRate(req.params.rate_gid);
        if (!result) {
            return res.status(404).json({ errors: [{ message: "Rate not found" }] });
        }
        res.status(200).json({ data: {} });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

