import React, { useEffect, useState } from "react";
import { api } from "../../api/client.js";
import Card from "../../components/ui/Card.jsx";
import Button from "../../components/ui/Button.jsx";
import Table from "../../components/ui/Table.jsx";
import StatusBadge from "../../components/ui/StatusBadge.jsx";
import Modal from "../../components/ui/Modal.jsx";
import { Field, Input, Select, Textarea } from "../../components/ui/Input.jsx";

export default function Verification() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ type: "skill", label: "", evidence: "" });

  function load() {
    api.get("/student/verification").then(setItems).catch((e) => setError(e.message));
  }
  useEffect(load, []);

  async function submit(e) {
    e.preventDefault();
    await api.post("/student/verification", form);
    setModalOpen(false);
    setForm({ type: "skill", label: "", evidence: "" });
    load();
  }

  const columns = [
    { key: "label", header: "Item" },
    { key: "type", header: "Type", render: (r) => <span className="capitalize">{r.type}</span> },
    { key: "submittedAt", header: "Submitted" },
    { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Verification</h1>
          <p className="body-text mt-1">Submit evidence for a skill, course, or internship to get verified.</p>
        </div>
        <Button onClick={() => setModalOpen(true)}>Submit Evidence</Button>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <Card padded={false}>
        <div className="p-5">
          <Table columns={columns} rows={items} emptyMessage="No submissions yet." />
        </div>
      </Card>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Submit Verification Evidence">
        <form onSubmit={submit}>
          <Field label="Type">
            <Select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="skill">Skill</option>
              <option value="course">Course</option>
              <option value="internship">Internship</option>
            </Select>
          </Field>
          <Field label="Label">
            <Input required value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} placeholder="e.g. Data Analysis" />
          </Field>
          <Field label="Evidence description">
            <Textarea value={form.evidence} onChange={(e) => setForm({ ...form, evidence: e.target.value })} placeholder="Describe the certificate, supervisor confirmation, or deliverable." />
          </Field>
          <Button type="submit" className="w-full">Submit for Review</Button>
        </form>
      </Modal>
    </div>
  );
}
