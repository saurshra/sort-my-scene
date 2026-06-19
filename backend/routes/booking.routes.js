const express = require("express");
const protect = require("../middleware/protect.js");

const {
  reserveSeats,
  confirmBooking,
} = require("../controllers/booking.controller.js");

const router = express.Router();

router.post("/reserve", protect, reserveSeats);
router.post("/bookings", protect, confirmBooking);

module.exports = router;
