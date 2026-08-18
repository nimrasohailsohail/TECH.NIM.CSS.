import React, { useEffect, useState } from "react";
import { api } from "../../api/client.js";
import StatCard from "../../components/ui/StatCard.jsx";
import Card from "../../components/ui/Card.jsx";

export default function PlatformStats() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/admin/stats").then(setStats).catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="text-sm text-red-600">{error}</p>;
  if (!stats) return <p className="text-sm text-gray-400">Loading...</p>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Platform Stats</h1>
        <p className="body-text mt-1">Platform-wide numbers across all workspaces.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <StatCard label="Trainings Completed" value={stats.trainingsCompleted} />
        <StatCard label="Internships Filled" value={stats.internshipsFilled} />
        <StatCard label="Jobs Filled" value={stats.jobsFilled} />
        <StatCard label="Total Trainings Live" value={stats.totalTrainings} />
        <StatCard label="Internship Postings" value={stats.totalInternshipPostings} />
        <StatCard label="Job Postings" value={stats.totalJobPostings} />
      </div>
      <Card>
        <div className="section-heading mb-3">Users by Workspace</div>
        <div className="grid grid-cols-3 gap-3">
          {stats.usersByWorkspace.map((u) => (
            <div key={u.workspace} className="text-center p-3 bg-navy-50 rounded-md">
              <div className="text-xl font-bold text-navy-900">{u.count}</div>
              <div className="text-xs text-gray-500">{u.workspace}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
