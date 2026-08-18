import React, { useEffect, useState } from "react";
import { api } from "../../api/client.js";
import Card from "../../components/ui/Card.jsx";
import Table from "../../components/ui/Table.jsx";

export default function Ratings() {
  const [ratings, setRatings] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/employer/ratings").then(setRatings).catch((e) => setError(e.message));
  }, []);

  const columns = [
    { key: "candidateName", header: "Candidate" },
    { key: "reliability", header: "Reliability" },
    { key: "skillAccuracy", header: "Skill Accuracy" },
    { key: "communication", header: "Communication" },
    { key: "review", header: "Review", render: (r) => <span className="text-gray-600">{r.review}</span> },
    { key: "createdAt", header: "Date" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Ratings & Reviews</h1>
        <p className="body-text mt-1">Ratings you've submitted after placements.</p>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Card padded={false}>
        <div className="p-5">
          <Table columns={columns} rows={ratings} emptyMessage="You haven't submitted any ratings yet. Rate candidates from their profile page after a placement." />
        </div>
      </Card>
    </div>
  );
}
