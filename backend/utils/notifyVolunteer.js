import transporter from "../config/nodemailer.js";

const notifyVolunteer = async (volunteerEmail, requestDetails) => {
  const mailOptions = {
    from: "spoof1707@outlook.com", // your sender email
    to: volunteerEmail,
    subject: "New Aid Request Assigned - RefugeeAid",
    text: `Hello Volunteer,

You have been assigned a new aid request.

Type: ${requestDetails.helpType}
Description: ${requestDetails.description}
Refugee: ${requestDetails.user?.name || "N/A"}

Please log in to your Volunteer dashboard to respond.

- RefugeeAid Team`
  };

  await transporter.sendMail(mailOptions);
};

export default notifyVolunteer;
