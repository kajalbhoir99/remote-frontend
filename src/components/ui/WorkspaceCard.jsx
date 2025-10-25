import React from "react";

export default function WorkspaceCard({ title, image, children }) {
  return (
    <div className="flex flex-col bg-white/80 backdrop-blur-lg rounded-3xl shadow-md border border-white/50 overflow-hidden hover:shadow-xl transition-all">
      <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-semibold">
        <img src={image} alt="icon" className="w-6 h-6" />
        <span>{title}</span>
      </div>
      <div className="flex-1 p-4 overflow-auto">{children}</div>
    </div>
  );
}
