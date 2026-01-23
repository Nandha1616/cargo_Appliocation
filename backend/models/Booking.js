const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
  userId: String,
  pickup: String,
  drop: String,
  vehicle: String,

  status: {
    type: String,
    default: "Order Confirmed"
  },

  lastUpdate: {
    type: String,
    default: "Waiting for vehicle assignment"
  },

  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Booking", BookingSchema);
