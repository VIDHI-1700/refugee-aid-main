import React from "react";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // ✅ correct import

const AidRequest = () => {
  const [formData, setFormData] = useState({
    helpType: "",
    urgency: "",
    description: "",
    contact: "",
  });

  const navigate = useNavigate(); // ✅ initialize hook here

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/requests", formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      alert("Your request has been submitted successfully!");
      setFormData({
        helpType: "",
        urgency: "",
        description: "",
        contact: "",
      });

      // ✅ Correct navigation
      navigate("/refugee-dashboard");
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-2xl">
        <h2 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Request Assistance
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block mb-2 font-semibold">Type of Help</label>
            <select
              name="helpType"
              value={formData.helpType}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-3"
            >
              <option value="">Select Help Type</option>
              <option>Food</option>
              <option>Shelter</option>
              <option>Medical</option>
              <option>Education</option>
              <option>Job Assistance</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-semibold">Urgency Level</label>
            <select
              name="urgency"
              value={formData.urgency}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-3"
            >
              <option value="">Select Urgency</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 font-semibold">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              required
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">Contact Details</label>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              required
              className="w-full border rounded-lg p-3"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
          >
            Submit Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default AidRequest;
