const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");

// Book Cargo
router.post("/book", async (req, res) => {
  const booking = await Booking.create(req.body);
  res.json(booking);
});

// Track Cargo
router.get("/track/:id", async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Not Found" });
    res.json(booking);
  } catch {
    res.status(400).json({ message: "Invalid Booking ID" });
  }
});

module.exports = router;
