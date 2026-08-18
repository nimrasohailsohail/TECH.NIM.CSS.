import React, { useEffect, useState } from "react";
import { api } from "../../api/client.js";
import Card from "../../components/ui/Card.jsx";
import Button from "../../components/ui/Button.jsx";
import Modal from "../../components/ui/Modal.jsx";
import { Field, Input } from "../../components/ui/Input.jsx";

export default function Cohorts() {
  const [cohorts, setCohorts] = useState([]);
  const [error, setError] = useState("");
  const [newModal, setNewModal] = useState(false);
  const [inviteModal, setInviteModal] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inviteMsg, setInviteMsg] = useState("");

  function load() {
    api.get("/institution/cohorts").then(setCohorts).catch((e) => setError(e.message));
  }
  useEffect(load, []);

  async function createCohort(e) {
    e.preventDefault();
    await api.post("/institution/cohorts", { name });
    setNewModal(false);
    setName("");
    load();
  }

  async function invite(e) {
    e.preventDefault();
    setInviteMsg("");
    try {
      await api.post(`/institution/cohorts/${inviteModal.id}/invite`, { email });
      setInviteMsg("Student added to cohort.");
      setEmail("");
      load();
    } catch (err) {
      setInviteMsg(err.message);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Cohorts</h1>
          <p className="body-text mt-1">Bulk-onboard enrolled students and manage cohort groups.</p>
        </div>
        <Button onClick={() => setNewModal(true)}>New Cohort</Button>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="grid md:grid-cols-2 gap-4">
        {cohorts.map((c) => (
          <Card key={c.id}>
            <div className="font-semibold text-navy-900">{c.name}</div>
            <div className="text-xs text-gray-500 mb-3">{c.studentCount} student{c.studentCount !== 1 ? "s" : ""}</div>
            <Button size="sm" variant="outline" onClick={() => { setInviteModal(c); setInviteMsg(""); }}>Invite Student by Email</Button>
          </Card>
        ))}
      </div>

      <Modal open={newModal} onClose={() => setNewModal(false)} title="Create New Cohort">
        <form onSubmit={createCohort}>
          <Field label="Cohort name"><Input required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. BS-CS Batch 2024" /></Field>
          <Button type="submit" className="w-full">Create Cohort</Button>
        </form>
      </Modal>

      <Modal open={!!inviteModal} onClose={() => setInviteModal(null)} title={`Invite Student to ${inviteModal?.name || ""}`}>
        <form onSubmit={invite}>
          <Field label="Student's registered email" hint="They must already have a CREP student account.">
            <Input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </Field>
          {inviteMsg && <p className="text-xs text-navy-700 mb-3">{inviteMsg}</p>}
          <Button type="submit" className="w-full">Add to Cohort</Button>
        </form>
      </Modal>
    </div>
  );
}
