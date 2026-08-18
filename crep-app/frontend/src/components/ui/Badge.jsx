import React from "react";

const styles = {
  verified: "bg-accent-50 text-accent-700 border border-accent-200",
  pending: "bg-amber-50 text-amber-700 border border-amber-200",
  inactive: "bg-gray-100 text-gray-500 border border-gray-200",
  navy: "bg-navy-50 text-navy-700 border border-navy-200",
};

export default function Badge({ children, tone = "inactive", className = "" }) {
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${styles[tone]} ${className}`}>
      {children}
    </span>
  );
}
