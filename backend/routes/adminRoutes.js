import express from "express";
 import { protect } from "../middleware/authMiddleware.js";
import {
  getAllUsers,
  getAllRequests,
  assignVolunteer,
  approveRequest,
  rejectRequest,
  generateReport,
} from "../controllers/adminController.js";

const router = express.Router();

router.get("/users", getAllUsers);
router.get("/requests", getAllRequests);
router.put("/assign/:id", assignVolunteer);
router.put("/assign/:id", protect, assignVolunteer);
router.put("/approve/:id", protect, approveRequest);
router.put("/reject/:id", protect, rejectRequest);
router.get("/report", protect, generateReport);
export default router;