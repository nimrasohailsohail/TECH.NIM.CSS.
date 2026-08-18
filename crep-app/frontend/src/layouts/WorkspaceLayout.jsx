import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const SIDEBARS = {
  student: [
    { to: "/student/dashboard", label: "Dashboard" },
    { to: "/student/career-discovery", label: "Career Discovery" },
    { to: "/student/trainings", label: "Trainings" },
    { to: "/student/internships", label: "Internships" },
    { to: "/student/jobs", label: "Jobs" },
    { to: "/student/passport", label: "My Passport" },
    { to: "/student/cv-builder", label: "CV Builder" },
    { to: "/student/verification", label: "Verification" },
    { to: "/student/settings", label: "Settings" },
  ],
  employer: [
    { to: "/employer/dashboard", label: "Dashboard" },
    { to: "/employer/search", label: "Search Candidates" },
    { to: "/employer/postings", label: "My Postings" },
    { to: "/employer/applicants", label: "Applicants" },
    { to: "/employer/ratings", label: "Ratings & Reviews" },
    { to: "/employer/settings", label: "Settings" },
  ],
  institution: [
    { to: "/institution/dashboard", label: "Dashboard" },
    { to: "/institution/cohorts", label: "Cohorts" },
    { to: "/institution/students", label: "Students" },
    { to: "/institution/analytics", label: "Analytics" },
    { to: "/institution/settings", label: "Settings" },
  ],
  admin: [
    { to: "/admin/dashboard", label: "Dashboard" },
    { to: "/admin/verification-queue", label: "Verification Queue" },
    { to: "/admin/postings-moderation", label: "Postings Moderation" },
    { to: "/admin/platform-stats", label: "Platform Stats" },
    { to: "/admin/settings", label: "Settings" },
  ],
};

const WORKSPACE_LABEL = {
  student: "Student / Career Switcher",
  employer: "Employer",
  institution: "Institution",
  admin: "Admin",
};

export default function WorkspaceLayout({ role, children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const items = SIDEBARS[role] || [];

  function handleLogout() {
    logout();
    navigate("/workspaces");
  }

  return (
    <div className="min-h-screen flex bg-gray-50">
      <aside className="w-60 shrink-0 bg-navy-900 text-white flex flex-col">
        <div className="px-5 py-5 border-b border-white/10">
          <span className="text-lg font-bold tracking-tight">CREP</span>
          <div className="text-xs text-navy-300 mt-0.5">{WORKSPACE_LABEL[role]}</div>
        </div>
        <nav className="flex-1 py-4 px-2 space-y-1">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive ? "bg-accent-600 text-white" : "text-navy-200 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 shrink-0 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <div className="text-sm text-gray-500">
            Logged in as <span className="font-semibold text-navy-900">{user?.name}</span>
            {" — "}
            <span className="text-navy-700">{WORKSPACE_LABEL[role]}</span>
          </div>
          <button
            onClick={handleLogout}
            className="text-sm font-medium text-navy-700 hover:text-navy-900"
          >
            Log out
          </button>
        </header>
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
