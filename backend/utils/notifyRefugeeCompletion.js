// utils/notifyRefugeeCompletion.js
import transporter from "../config/nodemailer.js";
import notifyAdmin from "./notifyAdmin.js";
const notifyRefugeeCompletion = async (refugeeEmail, requestDetails) => {
  const mailOptions = {
    from: "spoof1707@outlook.com", // your sender email
    to: refugeeEmail,
    subject: "Your Aid Request Has Been Completed - RefugeeAid",
    text: `Hello,

We are pleased to inform you that your aid request has been successfully completed.

Request Details:
- Type: ${requestDetails.helpType}
- Description: ${requestDetails.description}
- Status: ${requestDetails.status}

Thank you for trusting RefugeeAid. We hope this assistance has been helpful.

- RefugeeAid Team`
  };

  await transporter.sendMail(mailOptions);
  
    // 🔔 Notify Admin
  await notifyAdmin(
    "Refugee Notified of Completion",
    `Refugee ${refugeeEmail} has been notified that Request ${requestDetails._id} is completed`
  );
};

export default notifyRefugeeCompletion;
