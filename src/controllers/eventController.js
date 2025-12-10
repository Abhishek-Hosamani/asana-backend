const eventService = require("../services/eventService");

exports.getEvents = async (req, res) => {
    try {
        const events = await eventService.getEvents(req.query);
        res.status(200).json({ data: events });
    } catch (error) {
        res.status(500).json({ errors: [{ message: error.message }] });
    }
};

