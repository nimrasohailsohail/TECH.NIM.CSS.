import React from "react";

export default function Card({ children, className = "", padded = true }) {
  return (
    <div className={`bg-white rounded-lg border border-gray-200 shadow-sm ${padded ? "p-5" : ""} ${className}`}>
      {children}
    </div>
  );
}
