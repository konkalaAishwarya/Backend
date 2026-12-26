
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.send("TenantOS Backend Running");
});

app.get("/api/health", (req, res) => {
  res.json({
    message: "TenantOS API is healthy"
  });
});

// Authentication routes
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

// Authentication middleware
const authMiddleware = require("./middleware/authMiddleware");

// Protected API
app.get("/api/protected", authMiddleware, (req, res) => {
  res.status(200).json({
    message: "Access granted! You are authenticated.",
    user: req.user
  });
});

module.exports = app;
