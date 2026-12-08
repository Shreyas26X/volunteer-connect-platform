const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Sign a login token for a user
const signToken = (user) =>
  jwt.sign(
    { user: { id: user.id, role: user.role } },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

// User fields that are safe to send to the frontend
const publicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  ngoName: user.ngoName,
  volunteerPoints: user.volunteerPoints,
  badges: user.badges,
  date: user.date,
});

// ----------------------
// GET USER PROFILE  (GET /api/users/profile)
// ----------------------
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }
    return res.json(user);
  } catch (err) {
    console.error("Profile fetch error:", err.message);
    return res.status(500).json({ msg: "Internal server error" });
  }
};

// ----------------------
// UPDATE USER PROFILE  (PUT /api/users/profile)
// ----------------------
const updateUserProfile = async (req, res) => {
  const { name, ngoName } = req.body;

  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    if (name !== undefined) {
      if (!name.trim()) return res.status(400).json({ msg: "Name cannot be empty" });
      user.name = name.trim();
    }

    if (user.role === "ngo" && ngoName !== undefined) {
      if (!ngoName.trim()) return res.status(400).json({ msg: "Organization name cannot be empty" });
      user.ngoName = ngoName.trim();
    }

    await user.save();
    return res.json(publicUser(user));
  } catch (err) {
    console.error("Profile update error:", err.message);
    return res.status(500).json({ msg: "Server error while updating profile" });
  }
};

// ----------------------
// REGISTER USER  (POST /api/users/register)
// ----------------------
const registerUser = async (req, res) => {
  const { name, email, password, role, ngoName } = req.body;

  try {
    if (!name || !email || !password) {
      return res.status(400).json({ msg: "Name, email and password are required" });
    }
    if (password.length < 6) {
      return res.status(400).json({ msg: "Password must be at least 6 characters" });
    }
    // Only volunteer and NGO accounts can sign up
    const safeRole = role === "ngo" ? "ngo" : "volunteer";
    if (safeRole === "ngo" && !ngoName) {
      return res.status(400).json({ msg: "Organization name is required for NGO accounts" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (await User.findOne({ email: normalizedEmail })) {
      return res.status(400).json({ msg: "User already exists" });
    }

    const user = new User({
      name,
      email: normalizedEmail,
      password,
      role: safeRole,
      ...(safeRole === "ngo" && { ngoName }),
    });
    await user.save();

    return res.status(201).json({ token: signToken(user), user: publicUser(user) });
  } catch (err) {
    console.error("Register error:", err.message);
    return res.status(500).json({ msg: "Server error during registration" });
  }
};

// ----------------------
// LOGIN USER  (POST /api/users/login)
// ----------------------
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({ msg: "Email and password are required" });
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    return res.json({ token: signToken(user), user: publicUser(user) });
  } catch (err) {
    console.error("Login error:", err.message);
    return res.status(500).json({ msg: "Server error during login" });
  }
};

module.exports = {
  getUserProfile,
  updateUserProfile,
  registerUser,
  loginUser,
};
