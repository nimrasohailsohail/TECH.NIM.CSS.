import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Landing from "./pages/Landing.jsx";
import WorkspaceSelect from "./pages/WorkspaceSelect.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import AccessDenied from "./pages/AccessDenied.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import WorkspaceLayout from "./layouts/WorkspaceLayout.jsx";

import StudentDashboard from "./pages/student/Dashboard.jsx";
import CareerDiscovery from "./pages/student/CareerDiscovery.jsx";
import Trainings from "./pages/student/Trainings.jsx";
import Internships from "./pages/student/Internships.jsx";
import Jobs from "./pages/student/Jobs.jsx";
import Passport from "./pages/student/Passport.jsx";
import CVBuilder from "./pages/student/CVBuilder.jsx";
import Verification from "./pages/student/Verification.jsx";
import StudentSettings from "./pages/student/Settings.jsx";

import EmployerDashboard from "./pages/employer/Dashboard.jsx";
import SearchCandidates from "./pages/employer/SearchCandidates.jsx";
import CandidateProfile from "./pages/employer/CandidateProfile.jsx";
import MyPostings from "./pages/employer/MyPostings.jsx";
import Applicants from "./pages/employer/Applicants.jsx";
import Ratings from "./pages/employer/Ratings.jsx";
import EmployerSettings from "./pages/employer/Settings.jsx";

import InstitutionDashboard from "./pages/institution/Dashboard.jsx";
import Cohorts from "./pages/institution/Cohorts.jsx";
import InstitutionStudents from "./pages/institution/Students.jsx";
import Analytics from "./pages/institution/Analytics.jsx";
import InstitutionSettings from "./pages/institution/Settings.jsx";

import AdminDashboard from "./pages/admin/Dashboard.jsx";
import VerificationQueue from "./pages/admin/VerificationQueue.jsx";
import PostingsModeration from "./pages/admin/PostingsModeration.jsx";
import PlatformStats from "./pages/admin/PlatformStats.jsx";
import AdminSettings from "./pages/admin/Settings.jsx";

function wrap(role, Layout, Component) {
  return (
    <ProtectedRoute role={role}>
      <Layout role={role}>
        <Component />
      </Layout>
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/workspaces" element={<WorkspaceSelect />} />
      <Route path="/login/:role" element={<Login />} />
      <Route path="/signup/:role" element={<Signup />} />
      <Route path="/access-denied" element={<AccessDenied />} />

      {/* Student workspace */}
      <Route path="/student/dashboard" element={wrap("student", WorkspaceLayout, StudentDashboard)} />
      <Route path="/student/career-discovery" element={wrap("student", WorkspaceLayout, CareerDiscovery)} />
      <Route path="/student/trainings" element={wrap("student", WorkspaceLayout, Trainings)} />
      <Route path="/student/internships" element={wrap("student", WorkspaceLayout, Internships)} />
      <Route path="/student/jobs" element={wrap("student", WorkspaceLayout, Jobs)} />
      <Route path="/student/passport" element={wrap("student", WorkspaceLayout, Passport)} />
      <Route path="/student/cv-builder" element={wrap("student", WorkspaceLayout, CVBuilder)} />
      <Route path="/student/verification" element={wrap("student", WorkspaceLayout, Verification)} />
      <Route path="/student/settings" element={wrap("student", WorkspaceLayout, StudentSettings)} />

      {/* Employer workspace */}
      <Route path="/employer/dashboard" element={wrap("employer", WorkspaceLayout, EmployerDashboard)} />
      <Route path="/employer/search" element={wrap("employer", WorkspaceLayout, SearchCandidates)} />
      <Route path="/employer/candidates/:id" element={wrap("employer", WorkspaceLayout, CandidateProfile)} />
      <Route path="/employer/postings" element={wrap("employer", WorkspaceLayout, MyPostings)} />
      <Route path="/employer/applicants" element={wrap("employer", WorkspaceLayout, Applicants)} />
      <Route path="/employer/ratings" element={wrap("employer", WorkspaceLayout, Ratings)} />
      <Route path="/employer/settings" element={wrap("employer", WorkspaceLayout, EmployerSettings)} />

      {/* Institution workspace */}
      <Route path="/institution/dashboard" element={wrap("institution", WorkspaceLayout, InstitutionDashboard)} />
      <Route path="/institution/cohorts" element={wrap("institution", WorkspaceLayout, Cohorts)} />
      <Route path="/institution/students" element={wrap("institution", WorkspaceLayout, InstitutionStudents)} />
      <Route path="/institution/analytics" element={wrap("institution", WorkspaceLayout, Analytics)} />
      <Route path="/institution/settings" element={wrap("institution", WorkspaceLayout, InstitutionSettings)} />

      {/* Admin workspace */}
      <Route path="/admin/dashboard" element={wrap("admin", WorkspaceLayout, AdminDashboard)} />
      <Route path="/admin/verification-queue" element={wrap("admin", WorkspaceLayout, VerificationQueue)} />
      <Route path="/admin/postings-moderation" element={wrap("admin", WorkspaceLayout, PostingsModeration)} />
      <Route path="/admin/platform-stats" element={wrap("admin", WorkspaceLayout, PlatformStats)} />
      <Route path="/admin/settings" element={wrap("admin", WorkspaceLayout, AdminSettings)} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
