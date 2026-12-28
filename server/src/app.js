
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Import routes
const authRoutes = require("./routes/authRoutes");
const tenantRoutes = require("./routes/tenantRoutes");
const ownerRoutes = require("./routes/ownerRoutes");
const adminRoutes = require("./routes/adminRoutes");

// Home route
app.get("/", (req, res) => {
  res.send("TenantOS Backend Running");
});

// Health route
app.get("/api/health", (req, res) => {
  res.json({
    message: "TenantOS API is healthy"
  });
});

// Register routes
app.use("/api/auth", authRoutes);
app.use("/api/tenant", tenantRoutes);
app.use("/api/owner", ownerRoutes);
app.use("/api/admin", adminRoutes);

module.exports = app;
