const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  shopName: String,
  ownerName: String,
  email: String,
  phone: String,
  password: String,
  role: { type: String, default: "user" }
});

module.exports = mongoose.model("User", UserSchema);
