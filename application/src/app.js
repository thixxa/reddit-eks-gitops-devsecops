require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const postRoutes = require("./routes/postRoutes");

const app = express();

// Middleware
app.use(helmet());
app.use(express.json());

// API routes
app.use("/api/posts", postRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    application: "MiniReddit",
    timestamp: new Date().toISOString()
  });
});

// Root endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to MiniReddit DevSecOps Project!",
    version: "1.0.0"
  });
});

// Centralized error handler
app.use((err, req, res, next) => {
  console.error("Application error:", err);

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

module.exports = app;