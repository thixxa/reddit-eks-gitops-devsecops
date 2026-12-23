
require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const postRoutes = require("./routes/postRoutes");

const app = express();

// Middleware
app.use(helmet());
app.use(express.json());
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

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`MiniReddit running on port ${PORT}`);
});
