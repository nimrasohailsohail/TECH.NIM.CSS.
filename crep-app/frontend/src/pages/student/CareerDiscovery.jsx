import React, { useEffect, useState } from "react";
import { api } from "../../api/client.js";
import Card from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";

export default function CareerDiscovery() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/student/career-discovery").then(setData).catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="text-sm text-red-600">{error}</p>;
  if (!data) return <p className="text-sm text-gray-400">Loading...</p>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Career Discovery Engine</h1>
        <p className="body-text mt-1">{data.title}</p>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {data.suggestions.map((s, i) => (
          <Card key={i}>
            <div className="flex items-center justify-between mb-2">
              <div className="font-semibold text-navy-900">{s.name}</div>
              {s.timeline && <Badge tone="navy">{s.timeline}</Badge>}
            </div>
            <p className="body-text">{s.why}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
