import React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: "", password: "" });



  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const { data } = await axios.post(
      "http://localhost:5000/api/auth/login",
      formData
    );

    console.log("User Logged In:", data);

    // Save full user data
    localStorage.setItem("userInfo", JSON.stringify(data));
    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);

    // 🔥 Role based redirect
    // 🔥 Role based redirect
if (data.role === "admin") {
  navigate("/dashboard");
} else if (data.role === "user") {
  navigate("/user-dashboard");
} else if (data.role === "refugee") {
  // Refugee: first submit help request, then dashboard
  if (data.hasProfile) {
    navigate("/refugee-dashboard");   // ✅ already submitted request
  } else {
    navigate("/request-help");        // ❌ new refugee, must fill request form
  }
} else if (data.role === "volunteer") {
  // Volunteer: first fill profile form, then dashboard
  if (data.hasProfile) {
    navigate("/volunteer-dashboard"); // ✅ profile exists
  } else {
    navigate("/volunteer-form");      // ❌ new volunteer, must fill form
  }
}
else if (data.role === "ngo") {
  navigate("/ngo");

}
    else {
      navigate("/"); // fallback
    }

  } catch (error) {
    console.error(error.response?.data);
    alert(error.response?.data?.message || "Login failed");
  }
};

  return (
    <div className="min-h-screen grid md:grid-cols-2">
      {/* Left image */}
      <div
        className="hidden md:flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="bg-black/60 w-full h-full flex items-center justify-center p-10">
          <h1 className="text-white text-4xl font-bold text-center">
            Welcome Back to <br /> RefugeeAid
          </h1>
        </div>
      </div>

      {/* Form */}
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
          <h2 className="text-3xl font-bold text-center mb-2">Login</h2>
          <p className="text-gray-500 text-center mb-6">Access your account</p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-1">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold transition"
            >
              Login
            </button>
            <p className="text-sm text-center mt-2">
    <a href="/forgot-password" className="text-indigo-600 hover:underline">
      Forgot Password?
    </a>
  </p>
          </form>


          <p className="text-center text-sm mt-4">
            Don’t have an account?{" "}
            <Link to="/register" className="text-blue-600 font-medium">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;