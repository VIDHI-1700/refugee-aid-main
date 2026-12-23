// controllers/VerifyRegistrationOTPController.js
import User from "../models/User.js";

export const verifyRegistrationOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    // ✅ Mark verified and clear OTP
    user.verified = true;
    user.otp = null;
    await user.save();

    res.json({ message: "Registration verified successfully" });
  } catch (err) {
    // ⚠️ Important: use the same variable name here
    console.error("VerifyRegistrationOtp error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
