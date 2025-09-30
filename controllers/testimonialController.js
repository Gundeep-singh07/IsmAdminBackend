// controllers/testimonialController.js
const Testimonial = require("../models/Testimonial");

// Get all testimonials
const getAllTestimonials = async (req, res) => {
  try {
    const { page = 1, limit = 10, status = "approved", rating } = req.query;

    const query = { status };

    if (rating) {
      query.rating = { $gte: rating };
    }

    const testimonials = await Testimonial.find(query)
      .populate("addedBy", "username")
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Testimonial.countDocuments(query);

    res.json({
      testimonials,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: page,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1,
      },
    });
  } catch (error) {
    console.error("Get testimonials error:", error);
    res.status(500).json({
      error: "Failed to fetch testimonials",
      message: "Internal server error",
    });
  }
};

// Get single testimonial
const getTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id).populate(
      "addedBy",
      "username"
    );

    if (!testimonial) {
      return res.status(404).json({
        error: "Testimonial not found",
        message: "The requested testimonial does not exist",
      });
    }

    res.json({ testimonial });
  } catch (error) {
    console.error("Get testimonial error:", error);
    res.status(500).json({
      error: "Failed to fetch testimonial",
      message: "Internal server error",
    });
  }
};

// Create testimonial
const createTestimonial = async (req, res) => {
  try {
    const { customerName, review, rating, email, company, position, featured } =
      req.body;

    const testimonial = new Testimonial({
      customerName,
      review,
      rating,
      email,
      company,
      position,
      featured,
      addedBy: req.user._id,
    });

    await testimonial.save();
    await testimonial.populate("addedBy", "username");

    res.status(201).json({
      message: "Testimonial created successfully",
      testimonial,
    });
  } catch (error) {
    console.error("Create testimonial error:", error);
    res.status(500).json({
      error: "Failed to create testimonial",
      message: "Internal server error",
    });
  }
};

// Update testimonial
const updateTestimonial = async (req, res) => {
  try {
    const {
      customerName,
      review,
      rating,
      email,
      company,
      position,
      featured,
      status,
    } = req.body;

    const testimonial = await Testimonial.findById(req.params.id);

    if (!testimonial) {
      return res.status(404).json({
        error: "Testimonial not found",
        message: "The requested testimonial does not exist",
      });
    }

    // Update fields
    testimonial.customerName = customerName || testimonial.customerName;
    testimonial.review = review || testimonial.review;
    testimonial.rating = rating || testimonial.rating;
    testimonial.email = email !== undefined ? email : testimonial.email;
    testimonial.company = company !== undefined ? company : testimonial.company;
    testimonial.position =
      position !== undefined ? position : testimonial.position;
    testimonial.featured =
      featured !== undefined ? featured : testimonial.featured;
    testimonial.status = status || testimonial.status;

    await testimonial.save();
    await testimonial.populate("addedBy", "username");

    res.json({
      message: "Testimonial updated successfully",
      testimonial,
    });
  } catch (error) {
    console.error("Update testimonial error:", error);
    res.status(500).json({
      error: "Failed to update testimonial",
      message: "Internal server error",
    });
  }
};

// Delete testimonial
const deleteTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);

    if (!testimonial) {
      return res.status(404).json({
        error: "Testimonial not found",
        message: "The requested testimonial does not exist",
      });
    }

    await Testimonial.findByIdAndDelete(req.params.id);

    res.json({
      message: "Testimonial deleted successfully",
    });
  } catch (error) {
    console.error("Delete testimonial error:", error);
    res.status(500).json({
      error: "Failed to delete testimonial",
      message: "Internal server error",
    });
  }
};

module.exports = {
  getAllTestimonials,
  getTestimonial,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
};
