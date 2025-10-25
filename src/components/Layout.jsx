// src/components/Layout.jsx
import React from "react";
import { FaBell, FaUserCircle } from "react-icons/fa";
import { ThemeToggle } from "./ThemeToggle";

export default function Layout({ title, children }) {
  return (
    <div className="flex-1 flex flex-col min-h-screen bg-slate-50 transition-colors duration-500">
      {/* Header */}
      <header className="flex justify-between items-center bg-white shadow-sm p-4 rounded-xl border border-slate-100 mx-6 mt-6 mb-4">
        <h1 className="text-lg font-semibold text-slate-800">{title}</h1>

        <div className="flex items-center gap-4 text-slate-600">
          <ThemeToggle />
          <FaBell className="cursor-pointer hover:text-blue-600 transition" />
          <FaUserCircle className="text-blue-600 cursor-pointer" size={28} />
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 px-6 pb-6 overflow-auto">
        <div className="max-w-7xl mx-auto space-y-6">{children}</div>
      </main>
    </div>
  );
}
