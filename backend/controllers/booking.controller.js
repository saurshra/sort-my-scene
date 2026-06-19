const { reserveSeatsService } = require("../services/booking.service.js");

const { confirmBookingService } = require("../services/booking.service.js");

const reserveSeats = async (req, res) => {
  try {
    const { eventId, seatNumbers } = req.body;

    const reservation = await reserveSeatsService(
      req.user._id,
      eventId,
      seatNumbers,
    );

    res.status(201).json({
      success: true,
      reservation,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const confirmBooking = async (req, res) => {
  try {
    const { reservationId } = req.body;

    const booking = await confirmBookingService(req.user._id, reservationId);

    res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  reserveSeats,
  confirmBooking,
};
