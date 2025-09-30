// routes/authRoutes.js
const express = require("express");
const { login, getCurrentUser } = require("../controllers/authController");
const { authenticateToken } = require("../middleware/auth");
const { validateLogin } = require("../middleware/validation");

const router = express.Router();

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post("/login", validateLogin, login);

// @route   GET /api/auth/me
// @desc    Get current user
// @access  Private
router.get("/me", authenticateToken, getCurrentUser);

module.exports = router;
