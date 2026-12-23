import mongoose from "mongoose";

const requestSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    helpType: String,
    urgency: String,
    description: String,
    contact: String,

    status: {
      type: String,
      enum: ["pending","available","in-progress","completed","approved", "rejected"],
      default: "available",
    },

    assignedVolunteer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",   // 🔥 ye hi sahi hai
    },

  },
  { timestamps: true }
);

export default mongoose.model("Request", requestSchema);