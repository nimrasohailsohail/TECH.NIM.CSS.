import React from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import Card from "../../components/ui/Card.jsx";
import { Field, Input } from "../../components/ui/Input.jsx";

export default function Settings() {
  const { user } = useAuth();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Settings</h1>
        <p className="body-text mt-1">Manage your account details.</p>
      </div>
      <Card className="max-w-lg">
        <Field label="Full name"><Input value={user?.name || ""} disabled /></Field>
        <Field label="Email"><Input value={user?.email || ""} disabled /></Field>
        <Field label="Education level"><Input value={user?.educationLevel || "—"} disabled /></Field>
        <p className="text-xs text-gray-400">Profile editing isn't wired up in this prototype build.</p>
      </Card>
    </div>
  );
}
