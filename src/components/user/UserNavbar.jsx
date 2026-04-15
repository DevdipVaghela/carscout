import React from "react";
import { useNavigate, Outlet } from "react-router-dom";

export const UserNavbar = () => {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    alert("Logged out successfully 👋");
    navigate("/");
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="bg-gray-900 text-white px-6 py-4 shadow-lg">
        <div className="flex justify-between items-center">

          {/* LOGO */}
          <h1
            className="text-2xl font-bold cursor-pointer text-blue-400"
            onClick={() =>
              user?.role === "seller"
                ? navigate("/seller/dashboard")
                : navigate("/user/carlist")
            }
          >
            🚗 Car Scout
          </h1>

          {/* MENU */}
          <ul className="hidden md:flex gap-6 text-lg">
            {user?.role === "buyer" && (
              <>
            <li
              className="hover:text-blue-400 cursor-pointer"
              onClick={() => navigate("/user/home")}
            >
              Home
            </li>
            <li
              className="hover:text-blue-400 cursor-pointer"
              onClick={() => navigate("/user/browsecar")}
            >
              filters 
            </li>
            
            <li
              className="hover:text-blue-400 cursor-pointer"
              onClick={() => navigate("/user/about")}
            >
              About
            </li>
            <li
              className="hover:text-blue-400 cursor-pointer"
              onClick={() => navigate("/user/comparecars")}
            >
              Compare cars 
            </li>
            <li
  className="hover:text-blue-400 cursor-pointer"
  onClick={() => navigate("/user/my-testdrives")}
>
  My Test Drives
</li>
<li
  className="hover:text-blue-400 cursor-pointer"
  onClick={() => navigate("/user/offers")}
>
  My Offers
</li>
            <li
              className="hover:text-blue-400 cursor-pointer"
              onClick={() => navigate("/user/contact")}
            >
              Contact
            </li>
            </>
            )}
            {user?.role === "seller" && (
              <>
                <li
                  className="hover:text-blue-400 cursor-pointer"
                  onClick={() => navigate("/seller/dashboard")}
                >
                  Dashboard
                </li>
                <li
                  className="hover:text-blue-400 cursor-pointer"
                  onClick={() => navigate("/seller/sellerabout")}
                >
                  about
                </li>
                <li
                  className="hover:text-blue-400 cursor-pointer"
                  onClick={() => navigate("/seller/carform")}
                >
                  Add Car
                </li>
                <li
                  className="hover:text-blue-400 cursor-pointer"
                  onClick={() => navigate("/seller/mycars")}
                >
                  My Cars
                </li>
                <li
  className="hover:text-blue-400 cursor-pointer"
  onClick={() => navigate("/seller/testdrives")}
>
  Test Drives
</li>
<li
  className="cursor-pointer hover:text-blue-400"
  onClick={() => navigate("/seller/offers")}
>
  Received Offers
</li>
                <li
                  className="hover:text-blue-400 cursor-pointer"
                  onClick={() => navigate("/seller/messages")}
                >
                  Messages
                </li>
              </>
            )}

             {/* THIS ADMIN BUTTON  */}
  <li>
    
  </li>

          </ul>

          {/* USER + LOGOUT */}
          <div className="flex items-center gap-4">
            <span className="hidden md:block text-sm text-gray-300">
              👤 {user?.name || "User"}
            </span>

            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>

        </div>
      </nav>

      {/* 👇 IMPORTANT: CHILD ROUTES SHOW HERE */}
      <div className="p-4">
        <Outlet />
      </div>
    </>
  );
};