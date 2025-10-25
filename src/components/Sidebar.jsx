import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("loggedInUser");
    navigate("/");
  };

  return (
    <div className="w-64 bg-blue-700 text-white flex flex-col p-4">
      <h2 className="text-xl font-bold mb-6 text-center">My Workspace</h2>

      <nav className="flex flex-col gap-2">
        {[
          { path: "/dashboard", label: "Dashboard" },
          { path: "/docs", label: "Docs" },
          { path: "/whiteboard", label: "Whiteboard" },
          { path: "/taskboard", label: "Task Board" },
          { path: "/chat", label: "Chat" },
          { path: "/video", label: "Video" },
        ].map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `p-2 rounded transition ${
                isActive ? "bg-blue-900 font-semibold" : "hover:bg-blue-600"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={handleLogout}
        className="mt-auto bg-red-500 hover:bg-red-600 p-2 rounded"
      >
        Logout
      </button>
    </div>
  );
}
