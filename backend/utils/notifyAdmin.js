// utils/notifyAdmin.js
import transporter from "../config/nodemailer.js";

const notifyAdmin = async (subject, message) => {
  const mailOptions = {
    from: "spoof1707@outlook.com",          // your sender email
    to: "vidhinevrekar718@gmail.com",       // admin email
    subject,
    text: message,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Admin notification sent:", subject);
  } catch (err) {
    console.error("Error sending admin email:", err);
  }
};

export default notifyAdmin;
