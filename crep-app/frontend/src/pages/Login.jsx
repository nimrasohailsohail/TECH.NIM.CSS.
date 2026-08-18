import React, { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import { Field, Input } from "../components/ui/Input.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const ROLE_META = {
  student: { title: "Student & Graduate Login", demo: "student@crep.pk", home: "/student/dashboard" },
  employer: { title: "Employer Login", demo: "employer@crep.pk", home: "/employer/dashboard" },
  institution: { title: "Institution Login", demo: "institution@crep.pk", home: "/institution/dashboard" },
  admin: { title: "Admin Login", demo: "admin@crep.pk", home: "/admin/dashboard" },
};

export default function Login() {
  const { role } = useParams();
  const meta = ROLE_META[role] || ROLE_META.student;
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(email, password, role);
      navigate(ROLE_META[user.role]?.home || "/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function fillDemo() {
    setEmail(meta.demo);
    setPassword("crep123");
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="max-w-sm w-full">
        <Link to="/workspaces" className="text-xs text-navy-600 hover:underline mb-4 inline-block">
          &larr; Change workspace
        </Link>
        <Card>
          <h1 className="section-heading mb-1">{meta.title}</h1>
          <p className="text-xs text-gray-500 mb-5">Sign in to your CREP {role} workspace.</p>

          <form onSubmit={handleSubmit}>
            <Field label="Email">
              <Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.pk" />
            </Field>
            <Field label="Password">
              <Input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </Field>

            {error && <p className="text-xs text-red-600 mb-3">{error}</p>}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-4 bg-navy-50 border border-navy-100 rounded-md p-3 text-xs text-navy-700">
            <div className="font-semibold mb-1">Demo login</div>
            <div>{meta.demo} / crep123</div>
            <button onClick={fillDemo} className="mt-1.5 text-accent-700 font-medium hover:underline">
              Autofill demo credentials
            </button>
          </div>

          {role !== "admin" && (
            <p className="text-xs text-gray-500 mt-4 text-center">
              Don't have an account?{" "}
              <Link to={`/signup/${role}`} className="text-navy-700 font-medium hover:underline">
                Sign up
              </Link>
            </p>
          )}
        </Card>
      </div>
    </div>
  );
}
