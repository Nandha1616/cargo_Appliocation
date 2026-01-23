const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Connect MongoDB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/booking", require("./routes/booking"));
app.use("/api/admin", require("./routes/admin")); // ✅ ADMIN ROUTE

// Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
