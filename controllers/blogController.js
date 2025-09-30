// controllers/blogController.js
const Blog = require("../models/Blog");

// Get all blogs
const getAllBlogs = async (req, res) => {
  try {
    const { page = 1, limit = 10, status = "published", search } = req.query;

    const query = { status };

    // Add search functionality
    if (search) {
      query.$text = { $search: search };
    }

    const blogs = await Blog.find(query)
      .populate("author", "username")
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Blog.countDocuments(query);

    res.json({
      blogs,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        currentPage: page,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1,
      },
    });
  } catch (error) {
    console.error("Get blogs error:", error);
    res.status(500).json({
      error: "Failed to fetch blogs",
      message: "Internal server error",
    });
  }
};

// Get single blog
const getBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate(
      "author",
      "username"
    );

    if (!blog) {
      return res.status(404).json({
        error: "Blog not found",
        message: "The requested blog post does not exist",
      });
    }

    // Increment view count
    blog.viewCount += 1;
    await blog.save();

    res.json({ blog });
  } catch (error) {
    console.error("Get blog error:", error);
    res.status(500).json({
      error: "Failed to fetch blog",
      message: "Internal server error",
    });
  }
};

// Create blog
const createBlog = async (req, res) => {
  try {
    const { title, content, image, tags, status } = req.body;

    const blog = new Blog({
      title,
      content,
      image,
      tags,
      status,
      author: req.user._id,
    });

    await blog.save();
    await blog.populate("author", "username");

    res.status(201).json({
      message: "Blog created successfully",
      blog,
    });
  } catch (error) {
    console.error("Create blog error:", error);
    res.status(500).json({
      error: "Failed to create blog",
      message: "Internal server error",
    });
  }
};

// Update blog
const updateBlog = async (req, res) => {
  try {
    const { title, content, image, tags, status } = req.body;

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        error: "Blog not found",
        message: "The requested blog post does not exist",
      });
    }

    // Update fields
    blog.title = title || blog.title;
    blog.content = content || blog.content;
    blog.image = image !== undefined ? image : blog.image;
    blog.tags = tags || blog.tags;
    blog.status = status || blog.status;

    await blog.save();
    await blog.populate("author", "username");

    res.json({
      message: "Blog updated successfully",
      blog,
    });
  } catch (error) {
    console.error("Update blog error:", error);
    res.status(500).json({
      error: "Failed to update blog",
      message: "Internal server error",
    });
  }
};

// Delete blog
const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        error: "Blog not found",
        message: "The requested blog post does not exist",
      });
    }

    await Blog.findByIdAndDelete(req.params.id);

    res.json({
      message: "Blog deleted successfully",
    });
  } catch (error) {
    console.error("Delete blog error:", error);
    res.status(500).json({
      error: "Failed to delete blog",
      message: "Internal server error",
    });
  }
};

module.exports = {
  getAllBlogs,
  getBlog,
  createBlog,
  updateBlog,
  deleteBlog,
};
