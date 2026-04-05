const User = require("../models/User");

const getUserProfile = async (req, res) => {
  try {
    // ✅ VALIDATION
    if (!req.user || !req.user.id) {
      return res.status(400).json({
        error: "Invalid user request"
      });
    }

    const user = await User.findById(req.user.id).select("-password");

    // ✅ CHECK IF USER EXISTS
    if (!user) {
      return res.status(404).json({
        error: "User not found"
      });
    }

    // ✅ SUCCESS RESPONSE
    return res.status(200).json(user);

  } catch (err) {
    console.error("Profile fetch error:", err.message);

    // ✅ ERROR RESPONSE
    return res.status(500).json({
      error: "Internal server error"
    });
  }
};

module.exports = { getUserProfile };
