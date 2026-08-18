import React, { useEffect, useState } from "react";
import { api } from "../../api/client.js";
import Card from "../../components/ui/Card.jsx";
import Button from "../../components/ui/Button.jsx";
import StatusBadge from "../../components/ui/StatusBadge.jsx";

export default function Internships() {
  const [internships, setInternships] = useState([]);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);

  function load() {
    api.get("/student/internships").then(setInternships).catch((e) => setError(e.message));
  }
  useEffect(load, []);

  async function apply(id) {
    setBusyId(id);
    try {
      await api.post(`/student/internships/${id}/apply`, {});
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
        <h1 className="page-title">Internship Marketplace</h1>
        <p className="body-text mt-1">Apply to internships. Completed internships auto-add a verified Passport entry.</p>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="grid md:grid-cols-2 gap-4">
        {internships.map((i) => (
          <Card key={i.id}>
            <div className="font-semibold text-navy-900">{i.title}</div>
            <div className="text-xs text-gray-500 mb-2">{i.company} · {i.location} · {i.stipend}</div>
            <p className="body-text mb-3">{i.description}</p>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {i.skills.map((s) => (
                <span key={s} className="text-xs bg-navy-50 text-navy-700 px-2 py-0.5 rounded-full">{s}</span>
              ))}
            </div>
            {i.application ? (
              <StatusBadge status={i.application.status} />
            ) : (
              <Button size="sm" onClick={() => apply(i.id)} disabled={busyId === i.id}>
                {busyId === i.id ? "Applying..." : "Apply"}
              </Button>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
