const Event = require("../models/event.model.js");
const Seat = require("../models/seat.model.js");

exports.getAllEventsService = async () => {
  return await Event.find();
};

exports.getEventDetailsService = async (eventId) => {
  const event = await Event.findById(eventId);

  if (!event) {
    throw new Error("Event not found");
  }

  const seats = await Seat.find({
    eventId,
  }).sort({
    seatNumber: 1,
  });

  return {
    event,
    seats,
  };
};
