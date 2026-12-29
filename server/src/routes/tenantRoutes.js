
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  getTenantProfile
} = require("../controllers/tenantController");

// Tenant Dashboard
router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("tenant"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Welcome to Tenant Dashboard",
      user: {
        id: req.user.id,
        role: req.user.role
      }
    });
  }
);

// Tenant Profile
router.get(
  "/profile",
  authMiddleware,
  roleMiddleware("tenant"),
  getTenantProfile
);

module.exports = router;
