import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Volunteer from "../models/Volunteer.js";
import transporter from "../config/emailConfig.js";   // SendGrid transporter
import sendEmail from "../utils/transporter.js";  
    // Nodemailer helper wrapper

// 🔐 Generate JWT Token
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// 📝 Register User
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;


    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });

    }
    // generate otp
    const otp=Math.floor(100000 + Math.random() * 900000).toString();

    const user = await User.create({
      name,
      email,
      password, // model will hash in pre-save
      role: role || "refugee",
      otp,
      verified:false, //add this field in schema
    });

    //send OTP email
    await sendEmail({
      to:email,
      subject:"Your RefugeeAid OTP",
      text:`Your OTP is ${otp}`,
    })

    res.status(201).json({
      message: "OTP sent to your email for verification",
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: error.message });
  }
};

// 🔑 Login User
// 🔑 Login User
export const loginUser = async (req, res) => {
  try {
    console.log("📩 Incoming login request:", req.body); // Log request body

    const { email, password } = req.body;

    if (!email || !password) {
      console.log("❌ Missing email or password");
      return res.status(400).json({ message: "Email and password required" });
    }

    const user = await User.findOne({ email });
    console.log("🔎 Found user:", user);

    if (!user) {
      console.log("❌ No user found with email:", email);
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (!user.verified) {
      console.log("⚠️ User not verified:", email);
      return res.status(403).json({ message: "Please verify your email with OTP before logging in" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    console.log("🔑 Password match result:", isMatch);

    if (!isMatch) {
      console.log("❌ Password mismatch for user:", email);
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const volunteerProfile = await Volunteer.findOne({ user: user._id });
    console.log("👤 Volunteer profile found:", !!volunteerProfile);

    const token = generateToken(user._id, user.role);
    console.log("✅ Token generated:", token);

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token,
      hasProfile: !!volunteerProfile,
    });
  } catch (error) {
    console.error("💥 Login error:", error); // Log full error
    res.status(500).json({ message: error.message });
  }
};


// 📧 Send OTP via Email (general OTP flow)
export const sendOtp = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    await user.save();

    await sendEmail({
      to: email,
      subject: "Your RefugeeAid OTP",
      text: `Your OTP is ${otp}`,
    });

    res.json({ message: "OTP sent to your email" });
  } catch (err) {
    console.error("Error in sendOtp:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// 📧 Forgot Password (send reset OTP)
export const forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.otp = otp;
    await user.save();

    await transporter.sendMail({
      from: "spoof1707@outlook.com", // must be verified in SendGrid
      to: email,
      subject: "RefugeeAid Password Reset",
      text: `Your OTP is ${otp}`,
    });

    res.json({ message: "Password reset OTP sent to your email" });
  } catch (err) {
    console.error("Error in forgotPassword:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// 🔄 Reset Password with OTP
export const resetPassword = async (req, res) => {
  const { email, otp, newPassword } = req.body;

  try {
    // 🔎 Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 🔑 Validate OTP
    if (user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    // 🔒 Hash new password
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);

    // 🧹 Clear OTP
    user.otp = null;

    // 💾 Save user
    await user.save();

    // 🎟️ Generate JWT token
    const token = generateToken(user._id, user.role);

    // 🎉 Respond with token + role
    res.json({
      message: "Password reset successful",
      token,
      role: user.role,
    });
  } catch (err) {
    console.error("Error in resetPassword:", err);
    res.status(500).json({ message: "Server error" });
  }
};
