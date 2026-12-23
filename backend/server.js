import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import requestRoutes from "./routes/requestRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import volunteerRoutes from "./routes/volunteerRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import { protect, adminOnly } from "./middleware/authMiddleware.js";

console.log("SENDGRID_API_KEY loaded:", !!process.env.SENDGRID_API_KEY);
console.log("SENDGRID_API_KEY starts with:", process.env.SENDGRID_API_KEY?.slice(0,6));
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Root Route
app.get("/", (req, res) => {
  res.send("RefugeeAid API Running...");
});

// Auth Routes
app.use("/api/auth", authRoutes);


// Refugee Request Routes
app.use("/api/requests", protect, requestRoutes);

// Admin Routes
app.use("/api/admin", protect, adminOnly, adminRoutes);
// Volunteers Form 
app.use("/api/volunteer",volunteerRoutes);

// Contact Routes
app.use("/api/contact", contactRoutes);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

import refugeeRoutes from "./routes/refugeeRoutes.js";
app.use("/api/refugee", refugeeRoutes);
export default app;