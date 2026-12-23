// backend/config/emailConfig.js
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  host: "smtp.sendgrid.net",
  port: 587,
  auth: {
    user: "apikey", // must be literally this string
    pass: process.env.SENDGRID_API_KEY
  }
});

export default transporter;
