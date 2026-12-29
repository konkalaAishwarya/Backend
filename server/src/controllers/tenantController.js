
const User = require("../models/User");

// GET TENANT PROFILE
const getTenantProfile = async (req, res) => {
  try {
    const tenant = await User.findById(req.user.id)
      .select("-password");

    if (!tenant || tenant.role !== "tenant") {
      return res.status(404).json({
        success: false,
        message: "Tenant not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Tenant profile fetched successfully",
      tenant
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch tenant profile",
      error: error.message
    });
  }
};

module.exports = {
  getTenantProfile
};
