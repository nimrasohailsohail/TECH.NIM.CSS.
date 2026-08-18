import React, { useEffect, useState } from "react";
import { api } from "../../api/client.js";
import StatCard from "../../components/ui/StatCard.jsx";
import Card from "../../components/ui/Card.jsx";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/institution/dashboard").then(setData).catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="text-sm text-red-600">{error}</p>;
  if (!data) return <p className="text-sm text-gray-400">Loading...</p>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Institution Dashboard</h1>
        <p className="body-text mt-1">Overview of your cohorts' career readiness.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <StatCard label="Cohorts" value={data.cohortCount} />
        <StatCard label="Total Students" value={data.studentCount} />
        <StatCard label="Overall Readiness Score" value={`${data.overallReadinessScore}%`} />
      </div>
      <Card>
        <div className="section-heading mb-3">Recent Activity</div>
        <ul className="space-y-1.5">
          {data.recentActivity.map((a, i) => <li key={i} className="text-sm text-gray-700">• {a}</li>)}
        </ul>
      </Card>
    </div>
  );
}
