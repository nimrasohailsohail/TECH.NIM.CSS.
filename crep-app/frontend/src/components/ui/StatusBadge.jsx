import React from "react";
import Badge from "./Badge.jsx";

// Centralizes status -> color mapping used app-wide:
// green = verified/completed, amber = pending/in-progress, gray = not started/inactive
const STATUS_MAP = {
  verified: "verified",
  completed: "verified",
  accepted: "verified",
  offer: "verified",
  shortlisted: "verified",
  "in-progress": "pending",
  interview: "pending",
  pending: "pending",
  applied: "pending",
  "not-started": "inactive",
  rejected: "inactive",
};

export default function StatusBadge({ status }) {
  const tone = STATUS_MAP[status] || "inactive";
  const label = status.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return <Badge tone={tone}>{label}</Badge>;
}
