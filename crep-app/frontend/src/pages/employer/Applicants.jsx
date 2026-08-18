import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../api/client.js";
import Card from "../../components/ui/Card.jsx";
import Table from "../../components/ui/Table.jsx";
import StatusBadge from "../../components/ui/StatusBadge.jsx";
import { Select } from "../../components/ui/Input.jsx";

const JOB_STAGES = ["applied", "shortlisted", "interview", "offer", "rejected"];
const INTERNSHIP_STAGES = ["applied", "accepted", "in-progress", "completed"];

export default function Applicants() {
  const [applicants, setApplicants] = useState([]);
  const [error, setError] = useState("");
  const [sortByRating, setSortByRating] = useState(true);
  const navigate = useNavigate();

  function load() {
    api.get("/employer/applicants").then(setApplicants).catch((e) => setError(e.message));
  }
  useEffect(load, []);

  async function updateStatus(row, status) {
    await api.patch(`/employer/applicants/${row.kind}/${row.id}`, { status });
    load();
  }

  const sorted = [...applicants].sort((a, b) =>
    sortByRating ? b.candidate.crepRating - a.candidate.crepRating : 0
  );

  const columns = [
    { key: "name", header: "Candidate", render: (r) => (
      <button className="text-navy-700 font-medium hover:underline" onClick={() => navigate(`/employer/candidates/${r.candidate.id}`)}>
        {r.candidate.name}
      </button>
    )},
    { key: "postingTitle", header: "Posting" },
    { key: "kind", header: "Type", render: (r) => <span className="capitalize">{r.kind}</span> },
    { key: "crepRating", header: "CREP Rating", render: (r) => r.candidate.crepRating > 0 ? r.candidate.crepRating.toFixed(1) : "—" },
    { key: "verified", header: "Verification", render: (r) => `${r.candidate.verifiedCount} verified` },
    { key: "status", header: "Stage", render: (r) => (
      <Select value={r.status} onChange={(e) => updateStatus(r, e.target.value)} className="max-w-[150px] py-1">
        {(r.kind === "job" ? JOB_STAGES : INTERNSHIP_STAGES).map((s) => <option key={s} value={s}>{s}</option>)}
      </Select>
    )},
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Applicants</h1>
          <p className="body-text mt-1">Sortable by CREP Rating and verification level.</p>
        </div>
        <label className="text-sm text-gray-600 flex items-center gap-2">
          <input type="checkbox" checked={sortByRating} onChange={(e) => setSortByRating(e.target.checked)} />
          Sort by CREP Rating
        </label>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <Card padded={false}>
        <div className="p-5">
          <Table columns={columns} rows={sorted} emptyMessage="No applicants yet." />
        </div>
      </Card>
    </div>
  );
}
