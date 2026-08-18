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
        <p className="body-text mt-1">Manage your institution account details.</p>
      </div>
      <Card className="max-w-lg">
        <Field label="Contact name"><Input value={user?.name || ""} disabled /></Field>
        <Field label="Official email"><Input value={user?.email || ""} disabled /></Field>
        <Field label="Institution"><Input value={user?.institutionName || "—"} disabled /></Field>
        <Field label="Type"><Input value={user?.institutionType || "—"} disabled /></Field>
        <p className="text-xs text-gray-400">Profile editing isn't wired up in this prototype build.</p>
      </Card>
    </div>
  );
}
