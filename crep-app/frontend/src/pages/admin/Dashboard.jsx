import React, { useEffect, useState } from "react";
import { api } from "../../api/client.js";
import StatCard from "../../components/ui/StatCard.jsx";
import Card from "../../components/ui/Card.jsx";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/admin/dashboard").then(setData).catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="text-sm text-red-600">{error}</p>;
  if (!data) return <p className="text-sm text-gray-400">Loading...</p>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Admin Dashboard</h1>
        <p className="body-text mt-1">Platform-wide overview.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Users" value={data.totalUsers} />
        <StatCard label="Pending Verifications" value={data.pendingVerifications} />
        <StatCard label="Active Postings" value={data.activePostings} />
        <StatCard label="Students" value={data.byRole.student} />
      </div>
      <Card>
        <div className="section-heading mb-3">Users by Workspace</div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(data.byRole).map(([role, count]) => (
            <div key={role} className="text-center p-3 bg-navy-50 rounded-md">
              <div className="text-xl font-bold text-navy-900">{count}</div>
              <div className="text-xs text-gray-500 capitalize">{role}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
