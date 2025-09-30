// scripts/seedAdmin.js
const mongoose = require("mongoose");
const User = require("../models/User");
const Blog = require("../models/Blog");
const Testimonial = require("../models/Testimonial");
require("dotenv").config();

const connectDB = async () => {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI ||
        "mongodb+srv://indianmanuscripts1_db_user:aNxecKHmsSyoU0eB@cluster0.idcaj2b.mongodb.net/indianmanuscripts?retryWrites=true&w=majority&appName=Cluster0"
    );
    console.log("✅ MongoDB Connected for seeding");
    console.log("📊 Using database:", mongoose.connection.name);
  } catch (error) {
    console.error("❌ Database connection error:", error.message);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    console.log("🌱 Starting database seeding...");

    // Create admin user
    const existingAdmin = await User.findOne({
      username: process.env.ADMIN_USERNAME || "ism@1",
    });

    let admin;
    if (!existingAdmin) {
      admin = new User({
        username: process.env.ADMIN_USERNAME || "ism@1",
        password: process.env.ADMIN_PASSWORD || "ism@12.",
        role: "admin",
      });
      await admin.save();
      console.log("✅ Admin user created");
    } else {
      admin = existingAdmin;
      console.log("ℹ️  Admin user already exists");
    }

    // Clear existing blogs with null slugs to avoid duplicate key errors
    await Blog.deleteMany({ slug: null });
    console.log("🧹 Cleaned up blogs with null slugs");

    // Create sample blog posts only if none exist
    const blogCount = await Blog.countDocuments();
    if (blogCount === 0) {
      const sampleBlogs = [
        {
          title: "Welcome to Our Blog",
          content:
            "This is our first blog post with some sample content to demonstrate the blog functionality. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          image:
            "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400",
          status: "published",
          author: admin._id,
          tags: ["welcome", "introduction"],
        },
        {
          title: "Getting Started with Our Platform",
          content:
            "Learn how to make the most of our platform with this comprehensive guide. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
          image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400",
          status: "published",
          author: admin._id,
          tags: ["guide", "tutorial"],
        },
        {
          title: "Latest Updates and Features",
          content:
            "Discover the new features and improvements we've added to enhance your experience. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
          image:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400",
          status: "published",
          author: admin._id,
          tags: ["updates", "features"],
        },
      ];

      for (const blogData of sampleBlogs) {
        const blog = new Blog(blogData);
        await blog.save();
      }
      console.log("✅ Sample blog posts created");
    } else {
      console.log("ℹ️  Blog posts already exist");
    }

    // Clear existing testimonials to avoid duplicates
    const testimonialCount = await Testimonial.countDocuments();
    if (testimonialCount === 0) {
      const sampleTestimonials = [
        {
          customerName: "John Smith",
          review:
            "Excellent service! The team was professional and delivered exactly what we needed. Highly recommended for anyone looking for quality solutions.",
          rating: 5,
          email: "john.smith@example.com",
          company: "Tech Solutions Inc",
          position: "CEO",
          status: "approved",
          featured: true,
          addedBy: admin._id,
        },
        {
          customerName: "Sarah Johnson",
          review:
            "Great experience working with them. Quick turnaround and quality results. The communication was clear throughout the project.",
          rating: 4,
          email: "sarah.j@example.com",
          company: "Digital Marketing Pro",
          position: "Marketing Director",
          status: "approved",
          featured: false,
          addedBy: admin._id,
        },
        {
          customerName: "Michael Chen",
          review:
            "Outstanding work! They exceeded our expectations and delivered on time. The attention to detail was impressive.",
          rating: 5,
          email: "m.chen@example.com",
          company: "Innovation Labs",
          position: "CTO",
          status: "approved",
          featured: true,
          addedBy: admin._id,
        },
        {
          customerName: "Emily Davis",
          review:
            "Professional team with excellent communication. They understood our requirements perfectly and delivered a great solution.",
          rating: 4,
          email: "emily.davis@example.com",
          company: "Creative Agency",
          position: "Project Manager",
          status: "approved",
          featured: false,
          addedBy: admin._id,
        },
      ];

      await Testimonial.insertMany(sampleTestimonials);
      console.log("✅ Sample testimonials created");
    } else {
      console.log("ℹ️  Testimonials already exist");
    }

    console.log("🎉 Database seeding completed successfully!");
    console.log("\n📋 Login Credentials:");
    console.log(`Username: ${admin.username}`);
    console.log(`Password: ${process.env.ADMIN_PASSWORD || "ism@12."}`);
  } catch (error) {
    console.error("❌ Seeding error:", error);
  } finally {
    await mongoose.connection.close();
    console.log("🔐 Database connection closed");
    process.exit(0);
  }
};

const runSeed = async () => {
  await connectDB();
  await seedData();
};

runSeed();
