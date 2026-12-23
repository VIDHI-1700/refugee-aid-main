import User from "../models/User.js";
import Request from "../models/Request.js";
import notifyVolunteer from "../utils/notifyVolunteer.js";
import notifyAdmin from "../utils/notifyAdmin.js";
// Get all users
export const getAllUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

// Get all requests
export const getAllRequests = async (req, res) => {
  const requests = await Request.find()
    .populate("user", "name email")
    .populate("assignedVolunteer", "name email");

  res.json(requests);
};

// Assign volunteer


export const assignVolunteer = async (req, res) => {

  try {

    const { volunteerId } = req.body;

    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    request.assignedVolunteer = volunteerId;
    request.status = "available";

    await request.save();
     // 🔔 Notify Admin
    await notifyAdmin(
      "Volunteer Assigned",
      `Volunteer ${req.body.volunteerName} has been assigned to Request ${request._id}`
    );
    
    const volunteer = await User.findById(volunteerId);
    if (volunteer) {
      await notifyVolunteer(volunteer.email, request);
    }

    res.json({ message: "Volunteer assigned successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }

};

// controllers/adminController.js
export const approveRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    request.status = "approved";
    await request.save();

    res.json({ message: "Request approved successfully", request });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const rejectRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    request.status = "rejected";
    await request.save();

    res.json({ message: "Request rejected successfully", request });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


export const generateReport = async (req, res) => {
  try {
    // Aggregate counts by status
    const report = await Request.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 }
        }
      }
    ]);

    // Format into a summary object
    const summary = {
      totalRequests: await Request.countDocuments(),
      pendingRequests: report.find(r => r._id === "pending")?.count || 0,
      approvedRequests: report.find(r => r._id === "approved")?.count || 0,
      rejectedRequests: report.find(r => r._id === "rejected")?.count || 0,
      completedRequests: report.find(r => r._id === "completed")?.count || 0,
    };
res.json(summary);
  } catch (error) {
    console.error("Report Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
