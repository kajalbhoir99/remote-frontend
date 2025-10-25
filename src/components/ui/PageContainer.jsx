import React from "react";

export default function PageContainer({ children, center = false }) {
  return (
    <div
      className={`min-h-screen flex flex-col ${
        center ? "items-center justify-center" : ""
      } bg-gradient-to-br from-blue-50 via-white to-blue-100`}
    >
      {children}
    </div>
  );
}
