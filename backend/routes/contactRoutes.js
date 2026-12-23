import express from "express";
import Contact from "../models/Contact.js";

const router = express.Router();

// POST: Save contact
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    console.log("Received contact form:", req.body); // Debug log
// save to MongoDb
    const newContact = new Contact({ name, email, message });
    await newContact.save();

    res.status(201).json({ success: true, data: newContact });
  } catch (err) {
    console.error("Error saving contact:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET: Fetch all contacts
router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.status(200).json({ success: true, data: contacts });
  } catch (err) {
    console.error("Error fetching contacts:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;