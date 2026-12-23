// Refugee.jsx
import React from "react";
import  { useEffect, useState } from "react";
import axios from "axios";

const Refugee = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const token = localStorage.getItem("token"); // get token saved at login
        const res = await axios.get("http://localhost:5000/api/refugee/requests", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setRequests(res.data);
      } catch (err) {
        console.error("Error fetching refugee requests:", err);
      }
    };
    fetchRequests();
  }, []);

  return (
    <div className="refugee-dashboard p-6">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">My Aid Requests</h2>
      {requests.length === 0 ? (
        <p className="text-gray-600">You have not submitted any aid requests yet.</p>
      ) : (
        <div className="overflow-x-auto shadow-md rounded-lg">
          <table className="min-w-full border border-gray-200 bg-white">
            <thead className="bg-blue-100">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Request ID</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Status</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Assigned Volunteer</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Tracking Info</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req, idx) => (
                <tr key={req._id} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="px-4 py-2 text-sm text-gray-800">{req._id}</td>
                  <td className="px-4 py-2 text-sm font-medium">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold
                        ${req.status === "completed" ? "bg-green-100 text-green-700" :
                          req.status === "in-progress" ? "bg-yellow-100 text-yellow-700" :
                          "bg-red-100 text-red-700"}`}
                    >
                      {req.status}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-800">
                    {req.assignedVolunteer ? req.assignedVolunteer.name : "Pending"}
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-600">
                    {req.trackingInfo || "Not available"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Refugee;
