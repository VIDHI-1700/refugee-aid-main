import React from "react";
import  { useEffect, useState } from "react";
import { LogOut } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserDashboard = () => {

  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);

  // 🔒 Protect + Fetch data
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
    } else {
      fetchRequests();
    }
  }, []);

  // 📦 Fetch user requests from backend
  const fetchRequests = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/user/my-requests",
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

  // 🔐 Logout with confirmation
  const logoutHandler = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");

    if (confirmLogout) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-100">

      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-indigo-600 to-purple-700 text-white p-6">

        <h1 className="text-2xl font-bold mb-10 text-center">
          Refugee<span className="text-yellow-300">Aid</span>
        </h1>

        <ul className="space-y-4">
          <li className="bg-white/30 px-4 py-2 rounded-lg">
            My Requests
          </li>
        </ul>

        <button
          onClick={logoutHandler}
          className="mt-10 w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 py-2 rounded-lg transition"
        >
          <LogOut size={18} /> Logout
        </button>

      </aside>

      {/* Main */}
      <main className="flex-1 p-6">

        <div className="bg-white shadow rounded-xl px-6 py-4 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            My Aid Requests
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {requests.length === 0 ? (
            <p>No requests found</p>
          ) : (
            requests.map((req) => (

              <div
                key={req._id}
                className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold mb-3">
                  {req.helpType}
                </h3>

                <p className="text-gray-600 mb-2">
                  {req.description}
                </p>

                <StatusBadge status={req.status} />

              </div>

            ))
          )}

        </div>

      </main>

    </div>
  );
};

const StatusBadge = ({ status }) => {

  const styles =
    status === "pending"
      ? "bg-yellow-100 text-yellow-700"
      : status === "approved"
      ? "bg-blue-100 text-blue-700"
      : status === "in-progress"
      ? "bg-indigo-100 text-indigo-700"
      : "bg-green-100 text-green-700";

  return (
    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${styles}`}>
      {status}
    </span>
  );
};

export default UserDashboard;