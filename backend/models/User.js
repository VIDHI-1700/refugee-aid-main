import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

   role: {
  type: String,
  enum: ["user", "admin", "volunteer", "ngo", "refugee"], // ✅ refugee add kiya
  default: "user",
},

 otp: {
  type: String,
  verified: { type: Boolean, default: false },
},
verified: { type: Boolean, default: false }, // for OTP verification
  },
  { timestamps: true }
);

// ✅ Correct Password Hash Middleware
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  ;
});

// ✅ Compare Method
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;