import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const HOME = { student: "/student/dashboard", employer: "/employer/dashboard", institution: "/institution/dashboard", admin: "/admin/dashboard" };

export default function AccessDenied() {
  const { user } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="max-w-sm text-center">
        <div className="text-5xl mb-4">🚫</div>
        <h1 className="page-title mb-2">Access Denied</h1>
        <p className="body-text mb-6">
          You're signed in to the {user?.role || "current"} workspace and don't have permission to view this page.
        </p>
        <Button onClick={() => navigate(user ? HOME[user.role] : "/workspaces")}>
          {user ? "Back to my dashboard" : "Go to login"}
        </Button>
      </div>
    </div>
  );
}
