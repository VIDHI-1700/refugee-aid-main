import transporter from "./config/nodemailer.js";

const mailOptions = {
  from: process.env.EMAIL_USER,   // must be verified in SendGrid
  to: process.env.ADMIN_EMAIL,
  subject: "Test Email - RefugeeAid",
  text: "Hello Admin, this is a test email via SendGrid SMTP.",
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error("Error sending email:", error);
  } else {
    console.log("Email sent successfully:", info.response);
  }
});
