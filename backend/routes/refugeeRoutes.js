import express from "express";
import { createRequest, getRequests } from "../controllers/requestController.js";
import { protect } from "../middleware/authMiddleware.js"; // if you’re using JWT

const router = express.Router();

// Refugee submits a new request
router.post("/requests", protect, createRequest);

// Refugee fetches all their requests
router.get("/requests", protect, getRequests);

export default router;
