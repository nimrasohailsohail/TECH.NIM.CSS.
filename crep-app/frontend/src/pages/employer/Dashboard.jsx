import React, { useEffect, useState } from "react";
import { api } from "../../api/client.js";
import StatCard from "../../components/ui/StatCard.jsx";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/employer/dashboard").then(setData).catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="text-sm text-red-600">{error}</p>;
  if (!data) return <p className="text-sm text-gray-400">Loading...</p>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Employer Dashboard</h1>
        <p className="body-text mt-1">A quick view of your hiring activity.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Active Postings" value={data.activePostings} />
        <StatCard label="New Applicants" value={data.newApplicants} />
        <StatCard label="Shortlisted" value={data.shortlisted} />
        <StatCard label="Candidates in Pool" value={data.totalCandidatesInPool} />
      </div>
    </div>
  );
}
