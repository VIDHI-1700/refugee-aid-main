// utils/notifyRefugee.js
import transporter from "../config/nodemailer.js";

const notifyRefugee = async (refugeeEmail, requestDetails, type = "submitted") => {
  let subject, text;

  if (type === "submitted") {
    subject = "Your Aid Request Has Been Submitted - RefugeeAid";
    text = `Hello,

Thank you for submitting your aid request. It has been received and is now being processed.

Request Details:
- Type: ${requestDetails.helpType}
- Description: ${requestDetails.description}
- Status: ${requestDetails.status || "Pending"}

You can track the progress of your request anytime in your RefugeeAid dashboard.

- RefugeeAid Team`;
  } else if (type === "completed") {
    subject = "Your Aid Request Has Been Completed - RefugeeAid";
    text = `Hello,

We are pleased to inform you that your aid request has been successfully completed.

Request Details:
- Type: ${requestDetails.helpType}
- Description: ${requestDetails.description}
- Status: ${requestDetails.status}

Thank you for trusting RefugeeAid. We hope this assistance has been helpful.

- RefugeeAid Team`;
  }

  const mailOptions = {
    from: "spoof1707@outlook.com",
    to: refugeeEmail,
    subject,
    text,
  };

  await transporter.sendMail(mailOptions);
};

export default notifyRefugee;
