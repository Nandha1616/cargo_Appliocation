const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({
  name: String,
  capacity: String,
  available: {
    type: Boolean,
    default: true
  },
  image: String
});

module.exports = mongoose.model("Vehicle", vehicleSchema);
