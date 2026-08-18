import React, { useEffect, useState } from "react";
import { api } from "../../api/client.js";
import Card from "../../components/ui/Card.jsx";
import Button from "../../components/ui/Button.jsx";
import Badge from "../../components/ui/Badge.jsx";
import StatusBadge from "../../components/ui/StatusBadge.jsx";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);

  function load() {
    api.get("/student/jobs").then(setJobs).catch((e) => setError(e.message));
  }
  useEffect(load, []);

  async function apply(id) {
    setBusyId(id);
    try {
      await api.post(`/student/jobs/${id}/apply`, {});
      load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Job Discovery Feed</h1>
        <p className="body-text mt-1">Jobs matched to your Passport skills are shown first.</p>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="grid md:grid-cols-2 gap-4">
        {jobs.map((j) => (
          <Card key={j.id}>
            <div className="flex items-start justify-between mb-1">
              <div className="font-semibold text-navy-900">{j.title}</div>
              {j.matched && <Badge tone="verified">Matched</Badge>}
            </div>
            <div className="text-xs text-gray-500 mb-2">{j.company} · {j.location} · {j.salary}</div>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {j.skills.map((s) => (
                <span key={s} className="text-xs bg-navy-50 text-navy-700 px-2 py-0.5 rounded-full">{s}</span>
              ))}
            </div>
            {j.application ? (
              <StatusBadge status={j.application.status} />
            ) : (
              <Button size="sm" onClick={() => apply(j.id)} disabled={busyId === j.id}>
                {busyId === j.id ? "Applying..." : "One-Click Apply"}
              </Button>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
