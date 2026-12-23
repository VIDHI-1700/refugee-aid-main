import Request from "../models/Request.js";
import notifyRefugee from "../utils/notifyRefugee.js"; // import the refugee notifier
import notifyAdmin from "../utils/notifyAdmin.js";  // admin notifier

// Refugee creates a new request
export const createRequest = async (req, res) => {
  try {
    const request = await Request.create({
      user: req.user._id,
      helpType: req.body.helpType,
      urgency: req.body.urgency,
      description: req.body.description,
      contact: req.body.contact,
      status: "pending",
    });

    // 🔔 Notify Admin
      await notifyAdmin(
        "New Refugee Help Request Submitted",
        `Refugee ${req.user.name} submitted a request:\nType: ${request.helpType}\nDescription: ${request.description}`
      );
  
    // 🔔 Send confirmation email to refugee
    await notifyRefugee(req.user.email, {
      helpType: request.helpType,
      description: request.description,
      status: request.status,
    });

    res.status(201).json({
      message: "Request submitted successfully. Confirmation email sent.",
      request,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Refugee fetches all their requests
export const getRequests = async (req, res) => {
  try {
    const requests = await Request.find({ user: req.user._id })
      .populate("assignedVolunteer", "name email"); // show volunteer info
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
