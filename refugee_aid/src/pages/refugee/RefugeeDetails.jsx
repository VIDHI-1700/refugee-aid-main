import { useEffect, useState } from "react";
import React from "react";
import { IconPhone, IconAlertTriangle } from "@tabler/icons-react";

function RefugeeDetails({ refugeeId, onBack }) {

  const [refugee, setRefugee] = useState(null);

  useEffect(() => {

    fetch(`http://localhost:5000/api/admin/requests/${refugeeId}`)
      .then((res) => res.json())
      .then((data) => setRefugee(data))
      .catch((err) => console.log(err));

  }, [refugeeId]);

  if (!refugee) {
    return (
      <div className="p-10 text-center text-gray-500">
        Loading refugee details...
      </div>
    );
  }

  const urgencyColor =
    refugee.urgency === "High"
      ? "bg-red-500"
      : refugee.urgency === "Medium"
      ? "bg-yellow-500"
      : "bg-green-500";

  const statusColor =
    refugee.status === "pending"
      ? "bg-yellow-500"
      : refugee.status === "assigned"
      ? "bg-blue-500"
      : "bg-green-600";

  return (
    <div className="bg-gray-100 p-8 rounded">

      {/* Back Button */}

      <button
        onClick={onBack}
        className="text-indigo-600 mb-6 hover:underline"
      >
        ← Back to Requests
      </button>

      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Refugee Request Details
      </h1>

      <div className="bg-white rounded-xl shadow-lg p-8">

        <div className="flex justify-between items-center mb-6">

          <div className="flex items-center gap-3">
            <IconAlertTriangle size={28} className="text-indigo-600" />

            <h2 className="text-xl font-semibold text-gray-700">
              Help Request Information
            </h2>
          </div>

          <span className={`px-4 py-1 text-white text-sm rounded-full ${urgencyColor}`}>
            {refugee.urgency} Urgency
          </span>

        </div>

        <div className="grid grid-cols-2 gap-6">

          <div className="bg-gray-50 p-4 rounded-lg border">
            <p className="text-gray-500 text-sm">Help Type</p>
            <p className="font-semibold text-lg">{refugee.helpType}</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg border">
            <p className="text-gray-500 text-sm">Status</p>

            <span className={`px-3 py-1 text-white text-sm rounded-full ${statusColor}`}>
              {refugee.status}
            </span>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg border">

            <p className="text-gray-500 text-sm">Contact Number</p>

            <div className="flex items-center gap-2 font-semibold">
              <IconPhone size={18} />
              {refugee.contact}
            </div>

          </div>

          <div className="bg-gray-50 p-4 rounded-lg border">

            <p className="text-gray-500 text-sm">Request ID</p>

            <p className="font-semibold">
              {refugee._id}
            </p>

          </div>

        </div>

        <div className="mt-6 bg-gray-50 p-5 rounded-lg border">

          <p className="text-gray-500 text-sm mb-2">
            Description
          </p>

          <p className="text-gray-700 leading-relaxed">
            {refugee.description}
          </p>

        </div>

      </div>

    </div>
  );
}

export default RefugeeDetails;