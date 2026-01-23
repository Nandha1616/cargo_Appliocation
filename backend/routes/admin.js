const express = require("express");
const router = express.Router();

const Booking = require("../models/Booking");
const User = require("../models/User");
const Vehicle = require("../models/Vehicle");

// ================================
// GET ALL BOOKINGS (Admin)
// ================================
router.get("/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Error fetching bookings" });
  }
});

// ================================
// GET SINGLE BOOKING BY ID
// ================================
router.get("/booking/:id", async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: "Error fetching booking" });
  }
});

// ================================
// UPDATE CARGO STATUS + LAST UPDATE
// Admin controls status here
// ================================
router.put("/update-status/:id", async (req, res) => {
  try {
    const { status, lastUpdate } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status, lastUpdate },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: "Error updating cargo status" });
  }
});

// ================================
// GET ALL USERS (Admin)
// ================================
router.get("/users", async (req, res) => {
  try {
    const users = await User.find({ role: "user" });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
});

// ================================
// ADD VEHICLE
// ================================
router.post("/vehicle", async (req, res) => {
  try {
    const vehicle = await Vehicle.create(req.body);
    res.json(vehicle);
  } catch (error) {
    res.status(500).json({ message: "Error adding vehicle" });
  }
});

// ================================
// GET ALL VEHICLES
// ================================
router.get("/vehicles", async (req, res) => {
  try {
    const vehicles = await Vehicle.find();
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ message: "Error fetching vehicles" });
  }
});

module.exports = router;
