import React, { useEffect, useState } from "react";
import { api } from "../../api/client.js";
import Card from "../../components/ui/Card.jsx";
import Table from "../../components/ui/Table.jsx";
import Button from "../../components/ui/Button.jsx";

export default function VerificationQueue() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  function load() {
    api.get("/admin/verification-queue").then(setItems).catch((e) => setError(e.message));
  }
  useEffect(load, []);

  async function act(id, status) {
    await api.patch(`/admin/verification-queue/${id}`, { status });
    load();
  }

  const columns = [
    { key: "studentName", header: "Student" },
    { key: "type", header: "Type", render: (r) => <span className="capitalize">{r.type}</span> },
    { key: "label", header: "Item" },
    { key: "evidence", header: "Evidence", render: (r) => <span className="text-gray-600">{r.evidence}</span> },
    { key: "submittedAt", header: "Submitted" },
    { key: "actions", header: "Actions", render: (r) => (
      <div className="flex gap-2">
        <Button size="sm" variant="accent" onClick={() => act(r.id, "verified")}>Approve</Button>
        <Button size="sm" variant="danger" onClick={() => act(r.id, "rejected")}>Reject</Button>
      </div>
    )},
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Verification Queue</h1>
        <p className="body-text mt-1">Approve or reject pending skill-verification submissions.</p>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Card padded={false}>
        <div className="p-5">
          <Table columns={columns} rows={items} emptyMessage="No pending verifications." />
        </div>
      </Card>
    </div>
  );
}
