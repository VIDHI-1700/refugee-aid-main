import Volunteer from "../models/Volunteer.js";
import Request from "../models/Request.js";
import notifyRefugee from "../utils/notifyRefugee.js";
import notifyAdmin from "../utils/notifyAdmin.js";
// Create volunteer profile
export const createVolunteerProfile = async (req, res) => {
  try {

    const volunteer = await Volunteer.create({
      user: req.user._id,
      fullName: req.body.fullName,
      phone: req.body.phone,
      location: req.body.location,
      skills: req.body.skills,
      availability: req.body.availability,
      transport: req.body.transport
    });

    res.status(201).json(volunteer);

  } catch (error) {

    res.status(500).json({
      message: "Error creating volunteer profile"
    });

  }
};

// Get all volunteers
export const getAllVolunteers = async (req, res) => {

  try {

    const volunteers = await Volunteer.find().populate("user","name email");

    res.json(volunteers);

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    });

  }

};


export const getMyTasks = async (req, res) => {

  try {

    const tasks = await Request.find({
      assignedVolunteer: req.user._id
    });

    res.json(tasks);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }

};
//accept task
export const acceptTask = async (req, res) => {
  try {

    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    request.status = "in-progress";   // 🔥 update status

    await request.save();

    res.json({ message: "Task accepted" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
export const completeTask = async (req, res) => {
  try {
    // Populate refugee user so we can notify them
    const task = await Request.findById(req.params.id).populate("user", "name email");
    if (!task) return res.status(404).json({ message: "Task not found" });

    // Guard against null volunteer
    if (!task.assignedVolunteer) {
      return res.status(400).json({ message: "No volunteer assigned to this task" });
    }

    // Only the assigned volunteer can complete it
    if (task.assignedVolunteer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to complete this task" });
    }

    task.status = "completed";
    console.log("Task:", task)
    console.log("AssignedVolunteer:", task.assignedVolunteer);
console.log("User:", task.user);
    await task.save();

    // 🔔 Notify Admin
    await notifyAdmin(
      "Task Completed",
      `Volunteer ${req.user.name} completed Request ${task._id} for Refugee ${task.user.name}`
    );

    // 🔔 Notify refugee that their request is completed
    await notifyRefugee(task.user.email, {
      helpType: task.helpType,
      description: task.description,
      status: task.status
    }, "completed");

    res.json({ message: "Task marked as completed and refugee notified.", task });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
