const Seat = require("../models/seat.model.js");
const Reservation = require("../models/reservation.model.js");
const mongoose = require("mongoose");

exports.releaseExpiredReservations = async () => {
  const expiredReservations = await Reservation.find({
    status: "active",
    expiresAt: { $lt: new Date() },
  });

  for (const reservation of expiredReservations) {
    await Seat.updateMany(
      {
        eventId: reservation.eventId,
        seatNumber: { $in: reservation.seatNumbers },
      },
      {
        $set: {
          status: "available",
        },
      },
    );

    await Reservation.findByIdAndUpdate(reservation._id, {
      status: "expired",
    });
  }
};

exports.reserveSeatsService = async (userId, eventId, seatNumbers) => {
  const result = await Seat.updateMany(
    {
      eventId,
      seatNumber: { $in: seatNumbers },
      status: "available",
    },
    {
      $set: {
        status: "reserved",
      },
    },
  );

  if (result.modifiedCount !== seatNumbers.length) {
    throw new Error("One or more seats are unavailable");
  }

  const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

  const reservation = await Reservation.create({
    userId,
    eventId,
    seatNumbers,
    expiresAt,
    status: "active",
  });

  return reservation;
};

exports.confirmBookingService = async (userId, reservationId) => {
  try {
    const reservation = await Reservation.findById(reservationId);
    if (!reservation) {
      throw new Error("Reservation not found");
    }

    if (reservation.userId.toString() !== userId.toString()) {
      throw new Error("Unauthorized");
    }

    if (reservation.expiresAt < new Date()) {
      throw new Error("Reservation expired");
    }

    await Seat.updateMany(
      {
        eventId: reservation.eventId,
        seatNumber: {
          $in: reservation.seatNumbers,
        },
      },
      {
        $set: {
          status: "booked",
        },
      },
    );

    reservation.status = "booked";

    await reservation.save();

    return reservation;
  } catch (error) {
    throw error;
  }
};
