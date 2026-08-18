import React, { useEffect, useState } from "react";
import { api } from "../../api/client.js";
import Card from "../../components/ui/Card.jsx";
import Table from "../../components/ui/Table.jsx";
import ProgressBar from "../../components/ui/ProgressBar.jsx";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/institution/students").then(setStudents).catch((e) => setError(e.message));
  }, []);

  const columns = [
    { key: "name", header: "Student" },
    { key: "educationLevel", header: "Program" },
    { key: "trainingsCompleted", header: "Trainings Completed" },
    { key: "internshipsSecured", header: "Internships Secured" },
    { key: "passportCompletion", header: "Passport", render: (r) => <div className="w-32"><ProgressBar value={r.passportCompletion} /></div> },
    { key: "crepRating", header: "CREP Rating", render: (r) => (r.crepRating > 0 ? r.crepRating.toFixed(1) : "—") },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Students</h1>
        <p className="body-text mt-1">Per-student progress across your cohorts.</p>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Card padded={false}>
        <div className="p-5">
          <Table columns={columns} rows={students} emptyMessage="No students onboarded yet — add them via Cohorts." />
        </div>
      </Card>
    </div>
  );
}
