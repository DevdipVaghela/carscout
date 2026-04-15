import React, { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export const AdminSidebar = () => {

  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen">

      {/* SIDEBAR */}
      <div className={`bg-gray-900 text-white p-5 transition-all duration-300 
        ${isOpen ? "w-64" : "w-16"}`}>

        <button
          className="mb-6 text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>

        <ul className="space-y-4 font-medium">

          <li>
            <Link to="/admin/dashboard" className="block hover:text-blue-400">
              Dashboard
            </Link>
          </li>

          <li>
            <Link to="/admin/users" className="block hover:text-blue-400">
              Users
            </Link>
          </li>

          <li>
            <Link to="/admin/settings" className="block hover:text-blue-400">
              Settings
            </Link>
          </li>

          {/* ✅ NEW */}
          <li>
            <Link to="/admin/add-report" className="block hover:text-blue-400">
              Add Inspection Report
            </Link>
          </li>

          <li>
           <button
  onClick={() => {
    localStorage.removeItem("isAdminLoggedIn");
    alert("Admin logged out 👋");
    navigate("/admin");
  }}
  className="bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition duration-200 w-full mt-4"
>
  🚪 Logout
</button>
          </li>

        </ul>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-6 bg-gray-100">
        <Outlet/>
      </div>

    </div>
  );
};