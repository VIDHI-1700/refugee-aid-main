import express from "express";
import { createVolunteerProfile, getAllVolunteers, getMyTasks, acceptTask, completeTask} from "../controllers/volunteerController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/profile", protect, createVolunteerProfile);
router.get("/all", protect, getAllVolunteers);
router.get("/my-tasks", protect, getMyTasks);
router.put("/accept/:id", protect, acceptTask);
router.put("/complete/:id", protect, completeTask);
export default router;