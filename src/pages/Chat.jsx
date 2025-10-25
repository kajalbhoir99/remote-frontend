import React from "react";
import ChatBox from "../components/ChatBox";

export default function Chat() {
  return (
    <div className="flex flex-col h-full bg-gray-50 rounded-2xl shadow-inner">
      {/* Header */}
      <div className="flex items-center justify-between bg-blue-600 text-white px-6 py-3 rounded-t-2xl">
        <h1 className="text-lg font-semibold">💬 Team Chat</h1>
        <span className="text-sm opacity-90">Online: 4 members</span>
      </div>

      {/* ChatBox */}
      <div className="flex-1 p-4 overflow-hidden">
        <ChatBox />
      </div>
    </div>
  );
}
