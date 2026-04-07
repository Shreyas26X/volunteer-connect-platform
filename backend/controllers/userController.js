const User = require("../models/User");
const jwt = require("jsonwebtoken");

// ----------------------
// GET USER PROFILE
// ----------------------
const getUserProfile = async (req, res) => {
  try {
    // Validation
    if (!req.user || !req.user.id) {
      return res.status(400).json({
        error: "Invalid user request"
      });
    }

    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        error: "User not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: user
    });

  } catch (err) {
    console.error("Profile fetch error:", err.message);

    return res.status(500).json({
      error: "Internal server error"
    });
  }
};

// ----------------------
// REGISTER USER
// ----------------------
const registerUser = async (req, res) => {
  const { name, email, password, role, ngoName } = req.body;

  try {
    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({
        error: "All fields are required"
      });
    }

    let user = await User.findOne({ email });

    if (user) {
      return res.status(400).json({
        error: "User already exists"
      });
    }

    user = new User({
      name,
      email,
      password,
      role: role || "volunteer",
      ...(role === "ngo" && { ngoName })
    });

    await user.save();

    // 🔐 Improved JWT payload
    const payload = {
      user: {
        id: user.id,
        role: user.role
      }
    };

    const token = jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "1h" } // more secure expiry
    );

    return res.status(201).json({
      success: true,
      token
    });

  } catch (err) {
    console.error("Register error:", err.message);

    return res.status(500).json({
      error: "Server error during registration"
    });
  }
};

// ----------------------
// LOGIN USER
// ----------------------
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Validation
    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required"
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        error: "Invalid credentials"
      });
    }

    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(400).json({
        error: "Invalid credentials"
      });
    }

    // 🔐 Improved JWT payload
    const payload = {
      user: {
        id: user.id,
        role: user.role
      }
    };

    const token = jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "1h" } // more secure expiry
    );

    return res.status(200).json({
      success: true,
      token
    });

  } catch (err) {
    console.error("Login error:", err.message);

    return res.status(500).json({
      error: "Server error during login"
    });
  }
};

// ----------------------
// EXPORTS
// ----------------------
module.exports = {
  getUserProfile,
  registerUser,
  loginUser
};