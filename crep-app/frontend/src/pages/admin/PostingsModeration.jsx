import React, { useEffect, useState } from "react";
import { api } from "../../api/client.js";
import Card from "../../components/ui/Card.jsx";
import Table from "../../components/ui/Table.jsx";
import Button from "../../components/ui/Button.jsx";
import Badge from "../../components/ui/Badge.jsx";

export default function PostingsModeration() {
  const [postings, setPostings] = useState([]);
  const [error, setError] = useState("");

  function load() {
    api.get("/admin/postings").then(setPostings).catch((e) => setError(e.message));
  }
  useEffect(load, []);

  async function remove(p) {
    if (!confirm(`Remove "${p.title}"?`)) return;
    await api.delete(`/admin/postings/${p.kind}/${p.id}`);
    load();
  }

  const columns = [
    { key: "title", header: "Title" },
    { key: "company", header: "Company" },
    { key: "kind", header: "Type", render: (r) => <Badge tone="navy">{r.kind}</Badge> },
    { key: "location", header: "Location" },
    { key: "actions", header: "Actions", render: (r) => <Button size="sm" variant="danger" onClick={() => remove(r)}>Remove</Button> },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Postings Moderation</h1>
        <p className="body-text mt-1">Review and moderate all job and internship postings.</p>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Card padded={false}>
        <div className="p-5">
          <Table columns={columns} rows={postings} emptyMessage="No postings on the platform yet." />
        </div>
      </Card>
    </div>
  );
}
