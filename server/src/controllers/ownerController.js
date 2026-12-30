
const User = require("../models/User");

// GET OWNER PROFILE
const getOwnerProfile = async (req, res) => {
  try {
    const owner = await User.findById(req.user.id)
      .select("-password");

    if (!owner || owner.role !== "owner") {
      return res.status(404).json({
        success: false,
        message: "Owner not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Owner profile fetched successfully",
      owner
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch owner profile",
      error: error.message
    });
  }
};

module.exports = {
  getOwnerProfile
};