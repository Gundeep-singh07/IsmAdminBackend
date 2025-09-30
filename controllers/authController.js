// controllers/authController.js
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Generate JWT token
const generateToken = (userId, role) => {
  return jwt.sign(
    { userId, role },
    process.env.JWT_SECRET || "your-secret-key-change-in-production",
    { expiresIn: process.env.JWT_EXPIRES_IN || "24h" }
  );
};

// Login controller
const login = async (req, res) => {
  try {
    console.log("📝 Login attempt:", req.body);

    const { username, password } = req.body;

    // Validate input
    if (!username || !password) {
      console.log("❌ Missing credentials");
      return res.status(400).json({
        error: "Validation Error",
        message: "Username and password are required",
      });
    }

    // Find user by username (remove isActive check temporarily for debugging)
    const user = await User.findOne({ username });

    console.log("🔍 User found:", user ? `Yes (${user.username})` : "No");

    if (!user) {
      console.log("❌ User not found");
      return res.status(401).json({
        error: "Invalid credentials",
        message: "Username or password is incorrect",
      });
    }

    // Check if user is active
    if (!user.isActive) {
      console.log("❌ User is inactive");
      return res.status(401).json({
        error: "Account disabled",
        message: "Your account has been disabled",
      });
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);

    console.log("🔐 Password valid:", isPasswordValid);

    if (!isPasswordValid) {
      console.log("❌ Invalid password");
      return res.status(401).json({
        error: "Invalid credentials",
        message: "Username or password is incorrect",
      });
    }

    // Generate token
    const token = generateToken(user._id, user.role);

    console.log("✅ Login successful for:", user.username);

    // Send response
    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("❌ Login error:", error);
    res.status(500).json({
      error: "Login failed",
      message: "Internal server error",
    });
  }
};

// Get current user
const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    res.json({
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error("Get current user error:", error);
    res.status(500).json({
      error: "Failed to get user info",
      message: "Internal server error",
    });
  }
};

// Create initial admin user (for setup)
const createInitialAdmin = async () => {
  try {
    const adminExists = await User.findOne({ role: "admin" });
    if (!adminExists) {
      const admin = new User({
        username: "ism@1",
        password: "ism@12.",
        role: "admin",
      });
      await admin.save();
      console.log("✅ Initial admin user created");
      console.log("   Username: ism@1");
      console.log("   Password: ism@12.");
    } else {
      console.log("ℹ️  Admin user already exists");
    }
  } catch (error) {
    console.error("❌ Error creating initial admin:", error);
  }
};

module.exports = {
  login,
  getCurrentUser,
  createInitialAdmin,
};
