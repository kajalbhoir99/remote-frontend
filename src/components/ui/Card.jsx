import React from "react";

export default function Card({ children, className = "" }) {
  return (
    <div
      className={`bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg border border-white/40 p-6 transition-all hover:shadow-xl ${className}`}
    >
      {children}
    </div>
  );
}
