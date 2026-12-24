
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to TenantOS Backend!");
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "TenantOS API is working"
    });
});

module.exports = app;
