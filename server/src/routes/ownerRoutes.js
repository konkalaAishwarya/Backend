
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  getOwnerProfile
} = require("../controllers/ownerController");

// Owner Dashboard
router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("owner"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Welcome to Owner Dashboard",
      user: {
        id: req.user.id,
        role: req.user.role
      }
    });
  }
);

// Owner Profile
router.get(
  "/profile",
  authMiddleware,
  roleMiddleware("owner"),
  getOwnerProfile
);

module.exports = router;