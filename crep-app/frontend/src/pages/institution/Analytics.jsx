import React, { useEffect, useState } from "react";
import { api } from "../../api/client.js";
import Card from "../../components/ui/Card.jsx";
import ProgressBar from "../../components/ui/ProgressBar.jsx";

export default function Analytics() {
  const [trend, setTrend] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/institution/analytics").then(setTrend).catch((e) => setError(e.message));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Analytics</h1>
        <p className="body-text mt-1">Cohort-level readiness trends.</p>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="grid md:grid-cols-2 gap-4">
        {trend.map((t, i) => (
          <Card key={i}>
            <div className="font-semibold text-navy-900 mb-2">{t.cohort}</div>
            <ProgressBar value={t.readiness} label="Average readiness" />
            <div className="flex justify-between text-xs text-gray-500 mt-3">
              <span>{t.studentCount} students</span>
              <span>Avg CREP Rating: {t.avgCrepRating > 0 ? t.avgCrepRating : "—"}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
