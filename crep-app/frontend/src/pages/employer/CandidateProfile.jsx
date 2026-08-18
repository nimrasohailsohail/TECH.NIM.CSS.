import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../../api/client.js";
import Card from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import Modal from "../../components/ui/Modal.jsx";
import { Field, Input, Textarea } from "../../components/ui/Input.jsx";

export default function CandidateProfile() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ reliability: 4, skillAccuracy: 4, communication: 4, review: "" });

  function load() {
    api.get(`/employer/candidates/${id}`).then(setData).catch((e) => setError(e.message));
  }
  useEffect(load, [id]);

  async function submitRating(e) {
    e.preventDefault();
    await api.post("/employer/ratings", { candidateId: id, ...form });
    setModalOpen(false);
    load();
  }

  if (error) return <p className="text-sm text-red-600">{error}</p>;
  if (!data) return <p className="text-sm text-gray-400">Loading...</p>;

  return (
    <div className="space-y-6">
      <Link to="/employer/search" className="text-xs text-navy-600 hover:underline">&larr; Back to search</Link>

      <div className="flex items-start justify-between">
        <div>
          <h1 className="page-title">{data.name}</h1>
          <p className="body-text mt-1">{data.educationLevel}</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-navy-900">{data.crepRating > 0 ? data.crepRating.toFixed(1) : "—"}</div>
          <div className="text-xs text-gray-500">CREP Rating</div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card><div className="text-xs text-gray-500 uppercase font-medium">Reliability</div><div className="text-xl font-bold text-navy-900">{data.ratingBreakdown?.reliability || "—"}</div></Card>
        <Card><div className="text-xs text-gray-500 uppercase font-medium">Skill Accuracy</div><div className="text-xl font-bold text-navy-900">{data.ratingBreakdown?.skillAccuracy || "—"}</div></Card>
        <Card><div className="text-xs text-gray-500 uppercase font-medium">Communication</div><div className="text-xl font-bold text-navy-900">{data.ratingBreakdown?.communication || "—"}</div></Card>
      </div>

      <Card>
        <div className="section-heading mb-3">Verified Skills</div>
        <div className="flex flex-wrap gap-2">
          {data.skills.length ? data.skills.map((s) => <Badge key={s} tone="verified">{s}</Badge>) : <p className="body-text">No verified skills yet.</p>}
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <div className="section-heading mb-3">Completed Trainings</div>
          {data.completedTrainings.length ? data.completedTrainings.map((t) => <div key={t.id} className="text-sm text-navy-800 mb-1">{t.title}</div>) : <p className="body-text">None.</p>}
        </Card>
        <Card>
          <div className="section-heading mb-3">Completed Internships</div>
          {data.completedInternships.length ? data.completedInternships.map((i) => <div key={i.id} className="text-sm text-navy-800 mb-1">{i.title} — {i.company}</div>) : <p className="body-text">None.</p>}
        </Card>
      </div>

      <Card>
        <div className="section-heading mb-3">Reviews</div>
        {data.reviews.length ? (
          <ul className="space-y-3">
            {data.reviews.map((r) => (
              <li key={r.id} className="border-b border-gray-100 pb-2 last:border-0">
                <p className="text-sm text-gray-700">{r.review}</p>
                <span className="text-xs text-gray-400">{r.createdAt}</span>
              </li>
            ))}
          </ul>
        ) : <p className="body-text">No reviews yet.</p>}
      </Card>

      <div className="flex gap-3">
        <Button onClick={() => setModalOpen(true)}>Rate This Candidate</Button>
        <Button variant="outline" onClick={() => window.print()}>Download CV</Button>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={`Rate ${data.name}`}>
        <form onSubmit={submitRating}>
          {["reliability", "skillAccuracy", "communication"].map((key) => (
            <Field key={key} label={key.replace(/([A-Z])/g, " $1").replace(/^\w/, (c) => c.toUpperCase())}>
              <Input type="number" min="1" max="5" step="0.1" value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
            </Field>
          ))}
          <Field label="Written review">
            <Textarea value={form.review} onChange={(e) => setForm({ ...form, review: e.target.value })} />
          </Field>
          <Button type="submit" className="w-full">Submit Rating</Button>
        </form>
      </Modal>
    </div>
  );
}
