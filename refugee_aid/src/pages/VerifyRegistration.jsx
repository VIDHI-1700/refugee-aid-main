import React from "react";
import  { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const VerifyRegistration = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Get email passed from Register.jsx
  const email = location.state?.email || "";

  const [otp, setOtp] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/verify-registration-otp",
        { email, otp }
      );

      console.log("Verification success:", data);
      alert("Account verified successfully!");

      // 🚀 Redirect to login after successful verification
      navigate("/login");
    } catch (error) {
      console.error("Verification error:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Verification failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-center mb-2">Verify Account</h2>
        <p className="text-gray-500 text-center mb-6">
          Enter the OTP sent to your email
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              value={email}
              readOnly
              className="w-full border rounded-xl px-4 py-2 bg-gray-100"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">OTP</label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter OTP"
              className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold transition"
          >
            Verify
          </button>
        </form>
      </div>
    </div>
  );
};

export default VerifyRegistration;
