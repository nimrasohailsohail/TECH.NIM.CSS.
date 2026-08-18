import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute({ role, children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-gray-400 text-sm">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/workspaces" state={{ from: location }} replace />;
  }

  if (user.role !== role) {
    return <Navigate to="/access-denied" replace />;
  }

  return children;
}
