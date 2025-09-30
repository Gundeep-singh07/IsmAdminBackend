const express = require("express");
const {
  getAllBlogs,
  getBlog,
  createBlog,
  updateBlog,
  deleteBlog,
} = require("../controllers/blogController");
const { authenticateToken, requireAdmin } = require("../middleware/auth");
const { validateBlog } = require("../middleware/validation");

const router = express.Router();

// @route   GET /api/blogs
// @desc    Get all blogs
// @access  Public
router.get("/", getAllBlogs);

// @route   GET /api/blogs/:id
// @desc    Get single blog
// @access  Public
router.get("/:id", getBlog);

// @route   POST /api/blogs
// @desc    Create blog
// @access  Private (Admin only)
router.post("/", authenticateToken, requireAdmin, validateBlog, createBlog);

// @route   PUT /api/blogs/:id
// @desc    Update blog
// @access  Private (Admin only)
router.put("/:id", authenticateToken, requireAdmin, validateBlog, updateBlog);

// @route   DELETE /api/blogs/:id
// @desc    Delete blog
// @access  Private (Admin only)
router.delete("/:id", authenticateToken, requireAdmin, deleteBlog);

module.exports = router;
