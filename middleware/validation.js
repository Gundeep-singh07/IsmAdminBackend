// middleware/validation.js
const { body, validationResult } = require("express-validator");

// Handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map((error) => ({
      field: error.path,
      message: error.msg,
    }));

    return res.status(400).json({
      error: "Validation failed",
      details: errorMessages,
    });
  }

  next();
};

// Blog validation rules
const validateBlog = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ min: 3, max: 200 })
    .withMessage("Title must be between 3 and 200 characters"),

  body("content")
    .trim()
    .notEmpty()
    .withMessage("Content is required")
    .isLength({ min: 10 })
    .withMessage("Content must be at least 10 characters long"),

  body("image")
    .optional()
    .trim()
    .isURL({ protocols: ["http", "https"] })
    .withMessage("Image must be a valid URL"),

  body("tags").optional().isArray().withMessage("Tags must be an array"),

  handleValidationErrors,
];

// Testimonial validation rules
const validateTestimonial = [
  body("customerName")
    .trim()
    .notEmpty()
    .withMessage("Customer name is required")
    .isLength({ min: 2, max: 100 })
    .withMessage("Customer name must be between 2 and 100 characters"),

  body("review")
    .trim()
    .notEmpty()
    .withMessage("Review is required")
    .isLength({ min: 10, max: 1000 })
    .withMessage("Review must be between 10 and 1000 characters"),

  body("rating")
    .isInt({ min: 1, max: 5 })
    .withMessage("Rating must be an integer between 1 and 5"),

  body("email").optional().trim().isEmail().withMessage("Email must be valid"),

  body("company")
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage("Company name cannot exceed 100 characters"),

  body("position")
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage("Position cannot exceed 100 characters"),

  handleValidationErrors,
];

// Login validation rules
const validateLogin = [
  body("username").trim().notEmpty().withMessage("Username is required"),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),

  handleValidationErrors,
];

module.exports = {
  validateBlog,
  validateTestimonial,
  validateLogin,
  handleValidationErrors,
};
