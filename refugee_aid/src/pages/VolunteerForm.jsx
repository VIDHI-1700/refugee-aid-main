import React from "react";
import { useState } from "react";
import axios from "axios";

const VolunteerProfile = () => {

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    age: "",
    gender: "",
    location: "",
    skills: "",
    experience: "",
    availability: "",
    languages: "",
    resources: "",
    transport: "",
    emergencyContact: "",
    motivation: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/volunteer/profile",
        formData,
        {
          headers:{
            Authorization:`Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      alert("Volunteer Profile Submitted Successfully!");

    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-indigo-100 flex justify-center items-center p-6">

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-xl p-10 w-full max-w-4xl"
      >

        <h2 className="text-3xl font-bold text-center text-blue-600 mb-8">
          Volunteer Registration Form
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <select
            name="gender"
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <input
            type="text"
            name="location"
            placeholder="City / Location"
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="skills"
            placeholder="Skills (Medical / Food / Teaching)"
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <input
            type="text"
            name="languages"
            placeholder="Languages Known"
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

          <select
            name="availability"
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >
            <option value="">Availability</option>
            <option>Full Time</option>
            <option>Part Time</option>
            <option>Weekends</option>
          </select>

          <select
            name="transport"
            onChange={handleChange}
            className="border p-3 rounded-lg"
          >
            <option value="">Transportation Available</option>
            <option>Car</option>
            <option>Bike</option>
            <option>None</option>
          </select>

          <input
            type="text"
            name="emergencyContact"
            placeholder="Emergency Contact"
            onChange={handleChange}
            className="border p-3 rounded-lg"
          />

        </div>

        <textarea
          name="experience"
          placeholder="Previous Volunteer Experience"
          onChange={handleChange}
          className="border p-3 rounded-lg w-full mt-5"
          rows="3"
        />

        <textarea
          name="resources"
          placeholder="Resources You Can Provide (Food, Clothes, Shelter)"
          onChange={handleChange}
          className="border p-3 rounded-lg w-full mt-5"
          rows="3"
        />

        <textarea
          name="motivation"
          placeholder="Why do you want to volunteer?"
          onChange={handleChange}
          className="border p-3 rounded-lg w-full mt-5"
          rows="3"
        />

        <button
          type="submit"
          className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
        >
          Submit Volunteer Profile
        </button>

      </form>

    </div>
  );
};

export default VolunteerProfile;