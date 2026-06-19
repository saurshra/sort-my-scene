const express = require("express");
const cors =require ("cors");
const cookieParser =require ("cookie-parser");
require ("./job/reservationStatus.js");

const authRoutes =require ("../routes/auth.routes.js");
const eventRoutes =require ("../routes/event.routes.js");
const bookingRoutes =require ("../routes/booking.routes.js");

const app = express();
app.use(cookieParser());
app.use(express.json());

app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.get("/", (req, res) => {
  res.send("Event Booking API Running");
});

app.use("/api/auth", authRoutes);

app.use("/api/events", eventRoutes);

app.use("/api", bookingRoutes);

module.exports = app;
