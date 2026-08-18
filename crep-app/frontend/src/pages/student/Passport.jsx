import React, { useEffect, useState } from "react";
import { api } from "../../api/client.js";
import Card from "../../components/ui/Card.jsx";
import Badge from "../../components/ui/Badge.jsx";
import Button from "../../components/ui/Button.jsx";
import Modal from "../../components/ui/Modal.jsx";
import { Field, Input, Textarea } from "../../components/ui/Input.jsx";

export default function Passport() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  function load() {
    api.get("/student/passport").then(setData).catch((e) => setError(e.message));
  }
  useEffect(load, []);

  async function addProject(e) {
    e.preventDefault();
    await api.post("/student/passport/project", { title, description: desc });
    setModalOpen(false);
    setTitle("");
    setDesc("");
    load();
  }

  if (error) return <p className="text-sm text-red-600">{error}</p>;
  if (!data) return <p className="text-sm text-gray-400">Loading...</p>;

  const shareUrl = `crep.pk/p/${data.publicSlug}`;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">My Passport</h1>
          <p className="body-text mt-1">Your verified record of skills, trainings, and internships.</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-navy-900">{data.crepRating > 0 ? data.crepRating.toFixed(1) : "—"}</div>
          <div className="text-xs text-gray-500">CREP Rating</div>
        </div>
      </div>

      <Card className="bg-navy-50 border-navy-100">
        <div className="text-xs text-navy-700">Public shareable link</div>
        <div className="text-sm font-medium text-navy-900 mt-0.5">{shareUrl}</div>
      </Card>

      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <div className="text-xs text-gray-500 uppercase font-medium">Reliability</div>
          <div className="text-xl font-bold text-navy-900">{data.ratingBreakdown?.reliability || "—"}</div>
        </Card>
        <Card>
          <div className="text-xs text-gray-500 uppercase font-medium">Skill Accuracy</div>
          <div className="text-xl font-bold text-navy-900">{data.ratingBreakdown?.skillAccuracy || "—"}</div>
        </Card>
        <Card>
          <div className="text-xs text-gray-500 uppercase font-medium">Communication</div>
          <div className="text-xl font-bold text-navy-900">{data.ratingBreakdown?.communication || "—"}</div>
        </Card>
      </div>

      <Card>
        <div className="section-heading mb-3">Skills</div>
        <div className="flex flex-wrap gap-2">
          {data.skills.length ? data.skills.map((s) => <Badge key={s} tone="verified">{s}</Badge>) : <p className="body-text">No skills added yet — complete a training to add one.</p>}
        </div>
      </Card>

      <Card>
        <div className="section-heading mb-3">Badges</div>
        <div className="flex flex-wrap gap-2">
          {data.badges.length ? data.badges.map((b) => <Badge key={b} tone="verified">{b}</Badge>) : <p className="body-text">No badges yet.</p>}
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <div className="section-heading mb-3">Completed Trainings</div>
          {data.completedTrainings.length ? (
            <ul className="space-y-2">
              {data.completedTrainings.map((t) => (
                <li key={t.id} className="text-sm text-navy-800">{t.title}</li>
              ))}
            </ul>
          ) : <p className="body-text">None completed yet.</p>}
        </Card>
        <Card>
          <div className="section-heading mb-3">Completed Internships</div>
          {data.completedInternships.length ? (
            <ul className="space-y-2">
              {data.completedInternships.map((i) => (
                <li key={i.id} className="text-sm text-navy-800">{i.title} — {i.company}</li>
              ))}
            </ul>
          ) : <p className="body-text">None completed yet.</p>}
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-3">
          <div className="section-heading">Projects</div>
          <Button size="sm" variant="outline" onClick={() => setModalOpen(true)}>Add Project</Button>
        </div>
        {data.projects.length ? (
          <ul className="space-y-3">
            {data.projects.map((p, i) => (
              <li key={i}>
                <div className="text-sm font-medium text-navy-900">{p.title}</div>
                <div className="text-sm text-gray-600">{p.description}</div>
              </li>
            ))}
          </ul>
        ) : <p className="body-text">No projects added yet.</p>}
      </Card>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add a Project">
        <form onSubmit={addProject}>
          <Field label="Project title">
            <Input required value={title} onChange={(e) => setTitle(e.target.value)} />
          </Field>
          <Field label="Description">
            <Textarea value={desc} onChange={(e) => setDesc(e.target.value)} />
          </Field>
          <Button type="submit" className="w-full">Save Project</Button>
        </form>
      </Modal>
    </div>
  );
}
