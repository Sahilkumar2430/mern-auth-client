import React, { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await API.get("/auth/me");
        setMessage(`Welcome ${res.data.user.role} (ID: ${res.data.user.id})`);
      } catch {
        setMessage("❌ Unauthorized, please login again");
      }
    };
    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-10 text-center">
        <h2 className="text-3xl font-bold text-indigo-600 mb-6">Dashboard</h2>
        <p className="text-gray-600 mb-6">{message}</p>
        <button
          onClick={handleLogout}
          className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
