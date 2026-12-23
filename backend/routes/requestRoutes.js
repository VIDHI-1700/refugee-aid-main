import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getRequests } from "../controllers/requestController.js";
import { createRequest } from "../controllers/requestController.js";

const router = express.Router();

router.post("/", createRequest);

router.get("/requests", protect, getRequests);

export default router;