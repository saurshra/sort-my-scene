const cron = require("node-cron");
const {
  releaseExpiredReservations,
} = require("../../services/booking.service.js");

cron.schedule("* * * * *", async () => {
  await releaseExpiredReservations();
});
