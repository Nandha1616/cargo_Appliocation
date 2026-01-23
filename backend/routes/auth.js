const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.post('/register', async (req, res) => {
  await User.create(req.body);
  res.json({ message: "User Registered" });
});

router.post('/login', async (req, res) => {
  const user = await User.findOne(req.body);
  if (!user) return res.status(401).json({ message: "Invalid Login" });
  res.json(user);
});

module.exports = router;
