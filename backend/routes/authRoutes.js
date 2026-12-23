import express from "express";
import { registerUser, loginUser, sendOtp, resetPassword, forgotPassword} from "../controllers/authController.js";
import { verifyRegistrationOtp } from "../controllers/VerifyRegistrationOTPController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/send-otp", sendOtp);
router.post("/reset-password", resetPassword);
router.post("/forgot-password", forgotPassword);
router.post("/verify-registration-otp", verifyRegistrationOtp)
export default router;
