const mongoose = require("mongoose");
const dotenv = require("dotenv");

const Event = require("../../models/event.model.js");
const Seat = require("../../models/seat.model.js");

dotenv.config();

const seedEvents = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    await Event.deleteMany();
    await Seat.deleteMany();

    const events = [
      {
        name: "Coldplay Concert",
        dateTime: new Date("2026-08-15T18:00:00"),
        venue: "Mumbai Stadium",
        totalSeats: 20,
      },
      {
        name: "Standup Comedy Night",
        dateTime: new Date("2026-09-01T20:00:00"),
        venue: "Andheri Auditorium",
        totalSeats: 30,
      },
      {
        name: "Tech Conference",
        dateTime: new Date("2026-10-10T10:00:00"),
        venue: "BKC Convention Center",
        totalSeats: 50,
      },
    ];

    for (const eventData of events) {
      const event = await Event.create(eventData);

      const seats = [];

      for (let i = 1; i <= event.totalSeats; i++) {
        seats.push({
          eventId: event._id,
          seatNumber: `A${i}`,
          status: "available",
        });
      }

      await Seat.insertMany(seats);
    }

    console.log("Events seeded successfully");

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedEvents();
