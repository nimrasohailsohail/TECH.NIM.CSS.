import React, { useState } from "react";
import { useNavigate, useParams, Link, useLocation } from "react-router-dom";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import { Field, Input, Select } from "../components/ui/Input.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const ROLE_HOME = {
  student: "/student/dashboard",
  employer: "/employer/dashboard",
  institution: "/institution/dashboard",
};

export default function Signup() {
  const { role } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    studentType: location.state?.subType || "university",
    educationLevel: "",
    companyName: "",
    companySize: "1-50",
    industry: "",
    institutionName: "",
    institutionType: "University",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      let payload = { role, name: form.name, email: form.email, password: form.password };
      if (role === "student") {
        payload = { ...payload, phone: form.phone, studentType: form.studentType, educationLevel: form.educationLevel };
      } else if (role === "employer") {
        payload = { ...payload, companyName: form.companyName, companySize: form.companySize, industry: form.industry };
      } else if (role === "institution") {
        payload = { ...payload, institutionName: form.institutionName, institutionType: form.institutionType };
      }
      const user = await signup(payload);
      navigate(ROLE_HOME[user.role] || "/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-10">
      <div className="max-w-md w-full">
        <Link to="/workspaces" className="text-xs text-navy-600 hover:underline mb-4 inline-block">
          &larr; Change workspace
        </Link>
        <Card>
          <h1 className="section-heading mb-1">Create your {role} account</h1>
          <p className="text-xs text-gray-500 mb-5">
            Only fields relevant to the {role} workspace are shown below.
          </p>

          <form onSubmit={handleSubmit}>
            <Field label="Full name">
              <Input required value={form.name} onChange={(e) => update("name", e.target.value)} />
            </Field>
            <Field label={role === "employer" ? "Work email" : role === "institution" ? "Official email" : "Email"}>
              <Input type="email" required value={form.email} onChange={(e) => update("email", e.target.value)} />
            </Field>

            {role === "student" && (
              <>
                <Field label="Phone number">
                  <Input required value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="03XX-XXXXXXX" />
                </Field>
                <Field label="I am a...">
                  <Select value={form.studentType} onChange={(e) => update("studentType", e.target.value)}>
                    <option value="post-matric">Post-Matric Student</option>
                    <option value="university">University Student</option>
                    <option value="graduate">Graduate / Job Seeker</option>
                    <option value="switcher">Career Switcher</option>
                  </Select>
                </Field>
                <Field label={form.studentType === "graduate" ? "Latest qualification" : "Education level / stream"}>
                  <Input
                    required
                    value={form.educationLevel}
                    onChange={(e) => update("educationLevel", e.target.value)}
                    placeholder={form.studentType === "graduate" ? "e.g. BS Computer Science" : "e.g. FSc Pre-Engineering, 1st year"}
                  />
                </Field>
              </>
            )}

            {role === "employer" && (
              <>
                <Field label="Company name">
                  <Input required value={form.companyName} onChange={(e) => update("companyName", e.target.value)} />
                </Field>
                <Field label="Company size">
                  <Select value={form.companySize} onChange={(e) => update("companySize", e.target.value)}>
                    <option value="1-50">1-50 employees</option>
                    <option value="50-200">50-200 employees</option>
                    <option value="200-500">200-500 employees</option>
                    <option value="500-1000">500-1000 employees</option>
                    <option value="1000+">1000+ employees</option>
                  </Select>
                </Field>
                <Field label="Industry">
                  <Input required value={form.industry} onChange={(e) => update("industry", e.target.value)} placeholder="e.g. IT Services" />
                </Field>
              </>
            )}

            {role === "institution" && (
              <>
                <Field label="Institution name">
                  <Input required value={form.institutionName} onChange={(e) => update("institutionName", e.target.value)} />
                </Field>
                <Field label="Institution type">
                  <Select value={form.institutionType} onChange={(e) => update("institutionType", e.target.value)}>
                    <option value="College">College</option>
                    <option value="University">University</option>
                  </Select>
                </Field>
              </>
            )}

            <Field label="Password">
              <Input type="password" required value={form.password} onChange={(e) => update("password", e.target.value)} />
            </Field>

            {error && <p className="text-xs text-red-600 mb-3">{error}</p>}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Creating account..." : "Create Account"}
            </Button>
          </form>

          <p className="text-xs text-gray-500 mt-4 text-center">
            Already have an account?{" "}
            <Link to={`/login/${role}`} className="text-navy-700 font-medium hover:underline">
              Log in
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
