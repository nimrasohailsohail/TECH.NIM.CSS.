import React, { useEffect, useState } from "react";
import { api } from "../../api/client.js";
import Card from "../../components/ui/Card.jsx";
import Button from "../../components/ui/Button.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Modal from "../../components/ui/Modal.jsx";
import { Field, Input, Select } from "../../components/ui/Input.jsx";

export default function MyPostings() {
  const [postings, setPostings] = useState([]);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ kind: "job", title: "", location: "", skills: "", salary: "", stipend: "", ratingThreshold: "" });

  function load() {
    api.get("/employer/postings").then(setPostings).catch((e) => setError(e.message));
  }
  useEffect(load, []);

  async function submit(e) {
    e.preventDefault();
    await api.post("/employer/postings", { ...form, skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean) });
    setModalOpen(false);
    setForm({ kind: "job", title: "", location: "", skills: "", salary: "", stipend: "", ratingThreshold: "" });
    load();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">My Postings</h1>
          <p className="body-text mt-1">Manage your job and internship postings.</p>
        </div>
        <Button onClick={() => setModalOpen(true)}>New Posting</Button>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="grid md:grid-cols-2 gap-4">
        {postings.map((p) => (
          <Card key={p.id}>
            <div className="flex items-start justify-between mb-1">
              <div className="font-semibold text-navy-900">{p.title}</div>
              <Badge tone="navy">{p.kind === "job" ? "Job" : "Internship"}</Badge>
            </div>
            <div className="text-xs text-gray-500 mb-2">{p.location} · {p.kind === "job" ? p.salary : p.stipend}</div>
            <div className="flex flex-wrap gap-1.5">
              {(p.skills || []).map((s) => <span key={s} className="text-xs bg-navy-50 text-navy-700 px-2 py-0.5 rounded-full">{s}</span>)}
            </div>
            {p.ratingThreshold ? <div className="text-xs text-gray-400 mt-2">Min CREP Rating: {p.ratingThreshold}</div> : null}
          </Card>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create New Posting">
        <form onSubmit={submit}>
          <Field label="Type">
            <Select value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value })}>
              <option value="job">Job</option>
              <option value="internship">Internship</option>
            </Select>
          </Field>
          <Field label="Title"><Input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Field>
          <Field label="Location"><Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></Field>
          <Field label="Skills needed (comma-separated)"><Input value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} placeholder="React, Web Development" /></Field>
          {form.kind === "job" ? (
            <Field label="Salary range"><Input value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} placeholder="PKR 80,000 - 100,000" /></Field>
          ) : (
            <Field label="Stipend"><Input value={form.stipend} onChange={(e) => setForm({ ...form, stipend: e.target.value })} placeholder="PKR 25,000/month" /></Field>
          )}
          <Field label="Optional CREP Rating threshold" hint="Leave blank for no minimum">
            <Input type="number" min="0" max="5" step="0.1" value={form.ratingThreshold} onChange={(e) => setForm({ ...form, ratingThreshold: e.target.value })} />
          </Field>
          <Button type="submit" className="w-full">Publish Posting</Button>
        </form>
      </Modal>
    </div>
  );
}
