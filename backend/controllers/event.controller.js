const {
  createEventService,
  getAllEventsService,
  getEventDetailsService,
} = require("../services/event.service.js");

const createEvent = async (req, res) => {
  try {
    const event = await createEventService(req.body);

    res.status(201).json({
      success: true,
      event,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllEvents = async (req, res) => {
  try {
    const events = await getAllEventsService();

    res.status(200).json({
      success: true,
      events,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getEventDetails = async (req, res) => {
  try {
    const data = await getEventDetailsService(req.params.id);

    res.status(200).json({
      success: true,
      ...data,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createEvent,
  getAllEvents,
  getEventDetails,
};
