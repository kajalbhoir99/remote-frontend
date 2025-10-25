import React from "react";

export default function Button({ children, variant = "primary", className = "", ...props }) {
  const base =
    "px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-md";
  const styles = {
    primary:
      "bg-gradient-to-r from-indigo-500 to-blue-500 text-white hover:from-blue-500 hover:to-indigo-500",
    secondary:
      "bg-gradient-to-r from-pink-400 to-purple-400 text-white hover:from-purple-400 hover:to-pink-400",
    outline: "border border-blue-500 text-blue-600 hover:bg-blue-50",
  };
  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
