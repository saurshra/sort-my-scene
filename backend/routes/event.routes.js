const express = require("express");
const {
  getAllEvents,
  getEventDetails,
  createEvent,
} = require("../controllers/event.controller.js");
const protect = require("../middleware/protect.js");

const router = express.Router();

router.get("/", getAllEvents);

router.get("/:id", getEventDetails);

module.exports = router;
