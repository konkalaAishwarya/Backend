
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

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

module.exports = router;
