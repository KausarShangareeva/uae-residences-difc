const express = require("express");
const cors = require("cors");
const leadRoutes = require("./routes/lead");

const app = express();

// Middleware
const defaultOrigins = [
  "http://localhost:5174",
  "http://localhost:5173",
  "https://difc-zabeel.netlify.app",
];
const extraOrigins = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(",").map((u) => u.trim()).filter(Boolean)
  : [];
const allowedOrigins = [...new Set([...defaultOrigins, ...extraOrigins])];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) {
        return callback(null, true);
      }
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  }),
);
app.set("trust proxy", 1);
app.use(express.json({ limit: "20kb" }));

// Routes
app.use("/api/leads", leadRoutes);

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, _req, res, _next) => {
  console.error("Error:", err.message);
  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

module.exports = app;
