import React from "react";
import Card from "./Card.jsx";

export default function StatCard({ label, value, sub }) {
  return (
    <Card>
      <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</div>
      <div className="text-2xl font-bold text-navy-900 mt-1">{value}</div>
      {sub && <div className="text-xs text-gray-500 mt-1">{sub}</div>}
    </Card>
  );
}
