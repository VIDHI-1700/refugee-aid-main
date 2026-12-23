import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {

  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [report, setReport] = useState([]);   // NEW
  const [activeTab, setActiveTab] = useState("dashboard");

 useEffect(() => {
  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login");
  } else {
    fetchUsers();
    fetchRequests();
    fetchVolunteers();
    fetchReport();
  }
}, []);

  const fetchUsers = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/admin/users",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setUsers(data);
      

    } catch (error) {
      console.log(error);
    }
  };

  const fetchRequests = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/admin/requests",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setRequests(data);

    } catch (error) {
      console.log(error);
    }
  };
  const assignVolunteer = async (requestId, volunteerId) => {

  if (!volunteerId) return;

  try {

    await axios.put(
      `http://localhost:5000/api/admin/assign/${requestId}`,
      { volunteerId },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    alert("Volunteer assigned successfully");

    fetchRequests();

  } catch (error) {
    console.log(error);
  }

};
// NEW: Approve request
const approveRequest = async (id) => {
  try {
    await axios.put(`http://localhost:5000/api/admin/approve/${id}`, {}, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    alert("Request approved ✅");
    fetchRequests();
  } catch (error) {
    console.log(error);
  }
};

// NEW: Reject request
const rejectRequest = async (id) => {
  try {
    await axios.put(`http://localhost:5000/api/admin/reject/${id}`, {}, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    alert("Request rejected ❌");
    fetchRequests();
  } catch (error) {
    console.log(error);
  }
};

// NEW: Fetch report
const fetchReport = async () => {
  try {
    const { data } = await axios.get("http://localhost:5000/api/admin/report", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    setReport(data);
  } catch (error) {
    console.log(error);
  }
};

const fetchVolunteers = async () => {

  try {

    const { data } = await axios.get(
      "http://localhost:5000/api/volunteer/all",
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    setVolunteers(data);

  } catch (error) {
    console.log(error);
  }

};
 const logoutHandler = () => {
  const confirmLogout = window.confirm("Are you sure you want to logout?");

  if (confirmLogout) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  }
};

  const totalUsers = users.length;
  const totalVolunteers = volunteers.length;
  const totalAdmins = users.filter((u) => u.role === "admin").length;

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}

      <div className="w-64 bg-indigo-700 text-white p-6">

        <h1 className="text-2xl font-bold mb-8">Admin Dashboard</h1>

        <ul className="space-y-4">

          <li
            onClick={() => setActiveTab("dashboard")}
            className="cursor-pointer hover:text-yellow-300"
          >
            Dashboard
          </li>

          <li
            onClick={() => setActiveTab("users")}
            className="cursor-pointer hover:text-yellow-300"
          >
            Users
          </li>

          <li
            onClick={() => setActiveTab("refugee")}
            className="cursor-pointer hover:text-yellow-300"
          >
            Refugee Requests
          </li>

          <li
            onClick={() => setActiveTab("volunteers")}
            className="cursor-pointer hover:text-yellow-300"
          >
            Volunteers
          </li>

        </ul>

        <button
          onClick={logoutHandler}
          className="mt-10 bg-red-500 px-4 py-2 rounded w-full flex items-center justify-center gap-2"
        >
          <LogOut size={16} />
          Logout
        </button>

      </div>

      {/* Right Content */}

      <div className="flex-1 p-8">

        {/* Dashboard */}

        {activeTab === "dashboard" && (

          <div>

            <h2 className="text-2xl font-bold mb-6">Dashboard Overview</h2>

            <div className="grid grid-cols-3 gap-6">

              <StatCard title="Total Users" value={totalUsers} />
              <StatCard title="Volunteers" value={totalVolunteers} />
              <StatCard title="Admins" value={totalAdmins} />
            </div>
{/* 👉 Generate Report button */}
    <button
      onClick={fetchReport}   // calls your report API again
      className="bg-blue-500 text-white px-4 py-2 rounded mt-6"
    >
      Generate Report
    </button>
{/*  Report Summary here */}
   <div className="grid grid-cols-3 gap-6 mt-6">
      <StatCard title="Total Requests" value={report?.totalRequests ?? 0} />
      <StatCard title="Pending" value={report?.pendingRequests ?? 0} />
      <StatCard title="Approved" value={report?.approvedRequests ?? 0} />
      <StatCard title="Rejected" value={report?.rejectedRequests ?? 0} />
      <StatCard title="Completed" value={report?.completedRequests ?? 0} />
    </div>
         </div>
        )}

        {/* Users */}

        {activeTab === "users" && (

          <div className="bg-white p-6 rounded shadow">

            <h2 className="text-xl font-semibold mb-4">All Users</h2>

            <table className="w-full">

              <thead>
                <tr className="bg-gray-200">
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Role</th>
                </tr>
              </thead>

              <tbody>

                {users.map((user) => (

                  <tr key={user._id} className="border-b">

                    <td className="p-3">{user.name}</td>
                    <td className="p-3">{user.email}</td>
                    <td className="p-3">{user.role}</td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>
        )}

        {/* Refugee Requests */}

       {activeTab === "refugee" && (

<div className="bg-white p-6 rounded shadow">

  <h2 className="text-xl font-semibold mb-4">
    Refugee Requests
  </h2>

  <table className="w-full">

    <thead>
      <tr className="bg-gray-200">
        <th className="p-3">Help Type</th>
        <th className="p-3">Urgency</th>
        <th className="p-3">Description</th>
        <th className="p-3">Contact</th>
        <th className="p-3">Status</th>
        <th className="p-3">Assign Volunteer</th>
        <th className="p-3">Actions</th> 
         <th className="p-3">Accepted</th> 
      </tr>
    </thead>

    <tbody>

      {requests.map((req) => (

       <tr key={req._id} className="border-b">

  <td className="p-3">{req.helpType}</td>

  <td className="p-3">
    <span
      className={`px-2 py-1 rounded text-white ${
        req.urgency === "High"
          ? "bg-red-500"
          : req.urgency === "Medium"
          ? "bg-yellow-500"
          : "bg-green-500"
      }`}
    >
      {req.urgency}
    </span>
  </td>

  <td className="p-3">{req.description}</td>
  <td className="p-3">{req.contact}</td>

  <td className="p-3 capitalize">{req.status}</td>

{/* Assign Volunteer */}
  <td className="p-3">
    {req.status === "pending" ? (
      <select
        onChange={(e) =>
          assignVolunteer(req._id, e.target.value)
        }
        className="border p-2 rounded"
      >
        <option value="">Select Volunteer</option>

        {volunteers.map((v) => (
          <option key={v._id} value={v.user?._id}>
            {v.fullName || v.user?.name}
          </option>
        ))}
      </select>
    ) : (
      "Assigned"
    )}
  </td>
   {/* NEW: Approve / Reject buttons */}
      <td className="p-3">
        <button
          onClick={() => approveRequest(req._id)}
          className="bg-green-500 text-white px-3 py-1 rounded mr-2"
        >
          Approve
        </button>
        <button
          onClick={() => rejectRequest(req._id)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Reject
        </button>
      </td>

  {/* 🔥 NEW COLUMN */}
  <td className="p-3">
    {(req.status === "in-progress"|| req.status === "completed")? (
      <span className="bg-green-100 text-green-700 px-3 py-1 rounded">
        Accepted ✅
      </span>
    ) : (
      <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded">
        Not Accepted
      </span>
    )}
  </td>

</tr>

      ))}

    </tbody>

  </table>

</div>

)}
 

        {/* Volunteers */}

{activeTab === "volunteers" && (

  <div className="bg-white p-6 rounded-lg shadow-lg">

    <h2 className="text-2xl font-semibold mb-6 text-gray-700">
      Registered Volunteers
    </h2>

    <div className="overflow-x-auto">

      <table className="w-full border-collapse">

        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-3 border">Name</th>
            <th className="p-3 border">Email</th>
            <th className="p-3 border">Phone</th>
            <th className="p-3 border">Location</th>
            <th className="p-3 border">Skills</th>
            <th className="p-3 border">Availability</th>
            <th className="p-3 border">Transport</th>
          </tr>
        </thead>

        <tbody>

          {volunteers.map((v) => (

            <tr key={v._id} className="hover:bg-gray-50">

              <td className="p-3 border">
                {v.fullName || v.user?.name}
              </td>

              <td className="p-3 border">
                {v.email || v.user?.email}
              </td>

              <td className="p-3 border">
                {v.phone}
              </td>

              <td className="p-3 border">
                {v.location}
              </td>

              <td className="p-3 border">
                {v.skills}
              </td>

              <td className="p-3 border">
                {v.availability}
              </td>

              <td className="p-3 border">
                {v.transport}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  </div>

)}
      </div>

    </div>
  );
};

const StatCard = ({ title, value }) => (

  <div className="bg-white p-6 rounded shadow text-center">

    <h3 className="text-gray-500">{title}</h3>

    <p className="text-3xl font-bold text-indigo-600 mt-2">
      {value}
    </p>

  </div>

);

export default AdminDashboard;