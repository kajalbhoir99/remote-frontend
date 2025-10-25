import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  PenTool,
  ClipboardList,
  MessageSquare,
  Video
} from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const features = [
    { name: "Docs", path: "/docs", gradient: "from-blue-500 to-blue-700", icon: <FileText size={32} /> },
    { name: "Whiteboard", path: "/whiteboard", gradient: "from-green-400 to-green-600", icon: <PenTool size={32} /> },
    { name: "TaskBoard", path: "/taskboard", gradient: "from-yellow-400 to-yellow-600", icon: <ClipboardList size={32} /> },
    { name: "Chat", path: "/chat", gradient: "from-purple-500 to-purple-700", icon: <MessageSquare size={32} /> },
    { name: "Video", path: "/video", gradient: "from-red-400 to-red-600", icon: <Video size={32} /> },
  ];

  return (
    <div className="p-6">
      {/* User Info Panel */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome, {currentUser?.email || "User"}!
          </h1>
          <p className="text-gray-600 mt-1">Start collaborating with your team.</p>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {features.map((feature) => (
          <div
            key={feature.name}
            onClick={() => navigate(feature.path)}
            className={`bg-linear-to-r ${feature.gradient} text-white p-6 rounded-2xl shadow-xl cursor-pointer transform hover:scale-105 hover:shadow-2xl transition duration-300`}
          >
            <div className="flex items-center space-x-4">
              <div>{feature.icon}</div>
              <h2 className="text-xl font-bold">{feature.name}</h2>
            </div>
            <p className="mt-2 text-gray-100">Click to open {feature.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
