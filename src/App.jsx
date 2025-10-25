import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import DocPage from "./pages/DocPage";
import WhiteboardPage from "./pages/WhiteboardPage";
import TaskBoard from "./pages/TaskBoard";
import Chat from "./pages/Chat";
import Video from "./pages/Video";
import Sidebar from "./components/Sidebar";

// 🔒 Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  return isLoggedIn ? children : <Navigate to="/" replace />;
};

function App() {
  const [workspaceId, setWorkspaceId] = useState("default-room");

  return (
    <Router>
      <Routes>
        {/* 🔐 Authentication Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* 🧩 Protected App Layout */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <div className="flex h-screen bg-gray-100">
                <Sidebar />
                <main className="flex-1 p-6 overflow-auto">
                  <Routes>
                    <Route path="/dashboard" element={<Dashboard />} />

                    {/* 📝 Google Docs–style collaborative document */}
                    <Route
                      path="/docs"
                      element={<DocPage workspaceId={workspaceId} />}
                    />

                    {/* 🎨 Collaborative whiteboard */}
                    <Route
                      path="/whiteboard"
                      element={<WhiteboardPage workspaceId={workspaceId} />}
                    />

                    {/* 📋 Task board */}
                    <Route path="/taskboard" element={<TaskBoard />} />

                    {/* 💬 Chat */}
                    <Route path="/chat" element={<Chat />} />

                    {/* 🎥 Video conference */}
                    <Route path="/video" element={<Video />} />
                  </Routes>
                </main>
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
