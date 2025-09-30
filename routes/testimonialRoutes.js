// routes/testimonialRoutes.js
const express = require("express");
const {
  getAllTestimonials,
  getTestimonial,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} = require("../controllers/testimonialController");
const { authenticateToken, requireAdmin } = require("../middleware/auth");
const { validateTestimonial } = require("../middleware/validation");

const router = express.Router();

// @route   GET /api/testimonials
// @desc    Get all testimonials
// @access  Public
router.get("/", getAllTestimonials);

// @route   GET /api/testimonials/:id
// @desc    Get single testimonial
// @access  Public
router.get("/:id", getTestimonial);

// @route   POST /api/testimonials
// @desc    Create testimonial
// @access  Private (Admin only)
router.post(
  "/",
  authenticateToken,
  requireAdmin,
  validateTestimonial,
  createTestimonial
);

// @route   PUT /api/testimonials/:id
// @desc    Update testimonial
// @access  Private (Admin only)
router.put(
  "/:id",
  authenticateToken,
  requireAdmin,
  validateTestimonial,
  updateTestimonial
);

// @route   DELETE /api/testimonials/:id
// @desc    Delete testimonial
// @access  Private (Admin only)
router.delete("/:id", authenticateToken, requireAdmin, deleteTestimonial);

module.exports = router;
