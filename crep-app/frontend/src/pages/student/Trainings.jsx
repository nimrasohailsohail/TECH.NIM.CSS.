import React, { useEffect, useState } from "react";
import { api } from "../../api/client.js";
import Card from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import StatusBadge from "../../components/ui/StatusBadge.jsx";
import { Input, Select } from "../../components/ui/Input.jsx";

export default function Trainings() {
  const [trainings, setTrainings] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("all");
  const [busyId, setBusyId] = useState(null);

  function load() {
    api.get("/student/trainings").then(setTrainings).catch((e) => setError(e.message));
  }

  useEffect(load, []);

  async function enroll(id) {
    setBusyId(id);
    try {
      await api.post(`/student/trainings/${id}/enroll`, {});
      load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusyId(null);
    }
  }

  const filtered = trainings.filter((t) => {
    const matchesSearch = (t.title + t.skill + t.subject).toLowerCase().includes(search.toLowerCase());
    const matchesDifficulty = difficulty === "all" || t.difficulty === difficulty;
    return matchesSearch && matchesDifficulty;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Practical Learning Studio</h1>
        <p className="body-text mt-1">Browse trainings and track your progress.</p>
      </div>

      <div className="flex gap-3">
        <Input placeholder="Search by skill or subject..." value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-xs" />
        <Select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="max-w-[160px]">
          <option value="all">All difficulties</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
        </Select>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((t) => (
          <Card key={t.id}>
            <div className="flex items-start justify-between mb-1">
              <div className="font-semibold text-navy-900">{t.title}</div>
              {t.forSwitchers && <Badge tone="navy">For Switchers</Badge>}
            </div>
            <div className="text-xs text-gray-500 mb-2">{t.subject} · {t.duration} · {t.difficulty}</div>
            <p className="body-text mb-3">{t.description}</p>
            <div className="flex items-center justify-between">
              {t.enrollment ? (
                <StatusBadge status={t.enrollment.status} />
              ) : (
                <Button size="sm" onClick={() => enroll(t.id)} disabled={busyId === t.id}>
                  {busyId === t.id ? "Enrolling..." : "Enroll"}
                </Button>
              )}
              {t.enrollment && t.enrollment.status === "in-progress" && (
                <span className="text-xs text-gray-500">{t.enrollment.progress}% complete</span>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
