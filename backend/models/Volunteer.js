import mongoose from "mongoose";

const volunteerSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  fullName: String,
  email: String,
  phone: String,
  age: Number,
  gender: String,
  location: String,

  skills: String,
  experience: String,
  availability: String,
  languages: String,

  resources: String,
  transport: String,

  emergencyContact: String,
  motivation: String,

  createdAt:{
    type:Date,
    default:Date.now
  }

});

export default mongoose.model("Volunteer", volunteerSchema);