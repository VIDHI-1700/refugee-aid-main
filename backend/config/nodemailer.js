import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  host: "smtp.sendgrid.net",   // use host, not service
  port: 587,
  auth: {
    user: "apikey",                 // always "apikey"
    pass: process.env.SENDGRID_API_KEY // your SendGrid API key
  }
});

export default transporter;
