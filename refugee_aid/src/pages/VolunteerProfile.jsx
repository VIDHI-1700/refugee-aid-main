// VolunteerProfile.jsx
import React from "react";
const VolunteerProfile = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-indigo-100 flex justify-center items-center p-6">
      <div className="bg-white shadow-xl rounded-xl p-10 w-full max-w-2xl">
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-8">
          Volunteer Profile
        </h2>

    
         <div className="space-y-4">
  <input
    type="text"
    placeholder="Full Name"
    className="border p-3 rounded-lg w-full"
  />
  <input
    type="email"
    placeholder="Email"
    className="border p-3 rounded-lg w-full"
  />
  <input
    type="text"
    placeholder="Phone Number"
    className="border p-3 rounded-lg w-full"
  />
  <input
    type="number"
    placeholder="Age"
    className="border p-3 rounded-lg w-full"
  />
  <input
    type="text"
    placeholder="Gender"
    className="border p-3 rounded-lg w-full"
  />
  <input
    type="text"
    placeholder="Location"
    className="border p-3 rounded-lg w-full"
  />
  <input
    type="text"
    placeholder="Skills"
    className="border p-3 rounded-lg w-full"
  />
  <input
    type="text"
    placeholder="Languages"
    className="border p-3 rounded-lg w-full"
  />
  <input
    type="text"
    placeholder="Availability"
    className="border p-3 rounded-lg w-full"
  />
  <input
    type="text"
    placeholder="Transport"
    className="border p-3 rounded-lg w-full"
  />
  <input
    type="text"
    placeholder="Emergency Contact"
    className="border p-3 rounded-lg w-full"
  />
  <textarea
    placeholder="Experience"
    className="border p-3 rounded-lg w-full"
    rows="3"
  />
  <textarea
    placeholder="Resources"
    className="border p-3 rounded-lg w-full"
    rows="3"
  />
  <textarea
    placeholder="Motivation"
    className="border p-3 rounded-lg w-full"
    rows="3"
  />
</div>

        <button
          type="button"
          className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
        >
          Edit Profile
        </button>
      </div>
    </div>
  );
};

export default VolunteerProfile;
