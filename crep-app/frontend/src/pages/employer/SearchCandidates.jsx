import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../api/client.js";
import Card from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import { Input, Select } from "../../components/ui/Input.jsx";

export default function SearchCandidates() {
  const [candidates, setCandidates] = useState([]);
  const [skill, setSkill] = useState("");
  const [minRating, setMinRating] = useState("0");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams();
    if (skill) params.set("skill", skill);
    if (minRating !== "0") params.set("minRating", minRating);
    api.get(`/employer/candidates?${params.toString()}`).then(setCandidates).catch((e) => setError(e.message));
  }, [skill, minRating]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Search Candidates</h1>
        <p className="body-text mt-1">Filter by skill, CREP Rating, and verification level.</p>
      </div>

      <div className="flex gap-3">
        <Input placeholder="Filter by skill (e.g. React)" value={skill} onChange={(e) => setSkill(e.target.value)} className="max-w-xs" />
        <Select value={minRating} onChange={(e) => setMinRating(e.target.value)} className="max-w-[180px]">
          <option value="0">Any CREP Rating</option>
          <option value="3">3.0+</option>
          <option value="4">4.0+</option>
          <option value="4.5">4.5+</option>
        </Select>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="grid md:grid-cols-2 gap-4">
        {candidates.map((c) => (
          <button key={c.id} onClick={() => navigate(`/employer/candidates/${c.id}`)} className="text-left">
            <Card className="hover:border-navy-400 hover:shadow-md transition-all cursor-pointer h-full">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-semibold text-navy-900">{c.name}</div>
                  <div className="text-xs text-gray-500">{c.educationLevel}</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-navy-900">{c.crepRating > 0 ? c.crepRating.toFixed(1) : "—"}</div>
                  <div className="text-xs text-gray-500">CREP Rating</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {c.skills.length ? c.skills.map((s) => <Badge key={s} tone="navy">{s}</Badge>) : <span className="text-xs text-gray-400">No verified skills yet</span>}
              </div>
              {c.verifiedCount > 0 && (
                <div className="mt-2"><Badge tone="verified">{c.verifiedCount} Verified Credential{c.verifiedCount > 1 ? "s" : ""}</Badge></div>
              )}
            </Card>
          </button>
        ))}
      </div>
    </div>
  );
}
