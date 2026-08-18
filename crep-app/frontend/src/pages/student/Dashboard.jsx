import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../api/client.js";
import StatCard from "../../components/ui/StatCard.jsx";
import Card from "../../components/ui/Card.jsx";
import ProgressBar from "../../components/ui/ProgressBar.jsx";
import Button from "../../components/ui/Button.jsx";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/student/dashboard").then(setData).catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="text-sm text-red-600">{error}</p>;
  if (!data) return <p className="text-sm text-gray-400">Loading dashboard...</p>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Your Dashboard</h1>
        <p className="body-text mt-1">Here's where you stand on your career-readiness journey.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Trainings In Progress" value={data.trainingsInProgress} />
        <StatCard label="Internships Applied" value={data.internshipsApplied} />
        <StatCard label="Passport Completion" value={`${data.passportCompletion}%`} />
        <StatCard label="CREP Rating" value={data.crepRating > 0 ? data.crepRating.toFixed(1) : "—"} sub={data.crepRating > 0 ? "out of 5.0" : "Not rated yet"} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <div className="section-heading mb-3">Passport Completion</div>
          <ProgressBar value={data.passportCompletion} />
          <Button size="sm" variant="outline" className="mt-4" onClick={() => navigate("/student/passport")}>
            View My Passport
          </Button>
        </Card>
        <Card>
          <div className="section-heading mb-3">Recommended Next Step</div>
          <p className="body-text">{data.recommendedNextStep}</p>
          <Button size="sm" className="mt-4" onClick={() => navigate("/student/career-discovery")}>
            Explore Career Discovery
          </Button>
        </Card>
      </div>
    </div>
  );
}
