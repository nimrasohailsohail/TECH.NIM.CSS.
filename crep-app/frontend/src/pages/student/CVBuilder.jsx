import React, { useEffect, useState } from "react";
import { api } from "../../api/client.js";
import Card from "../../components/ui/Card.jsx";
import Button from "../../components/ui/Button.jsx";

const QUESTION_BANKS = {
  "QA Testing": ["How do you write an effective test case?", "Walk me through how you'd report a bug you found.", "What's the difference between manual and automated testing?"],
  "Web Development": ["Explain the difference between props and state in React.", "How would you structure a REST API for a to-do app?", "What happens when you type a URL into a browser?"],
  "Digital Marketing": ["How would you plan a launch campaign on a limited budget?", "What metrics would you track for a social media campaign?", "How do you approach SEO for a new website?"],
  "Data Analysis": ["Walk me through how you'd clean a messy dataset.", "How would you explain a complex trend to a non-technical manager?", "What's the difference between a JOIN and a UNION in SQL?"],
  "default": ["Tell me about a project you're proud of.", "Describe a time you solved a problem under a tight deadline.", "Why are you interested in this role?"],
};

export default function CVBuilder() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/student/passport").then(setData).catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="text-sm text-red-600">{error}</p>;
  if (!data) return <p className="text-sm text-gray-400">Loading...</p>;

  const primarySkill = data.skills[0];
  const questions = QUESTION_BANKS[primarySkill] || QUESTION_BANKS.default;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">CV Builder & Interview Prep</h1>
        <p className="body-text mt-1">Auto-built from your Passport data — edit freely.</p>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <div className="section-heading">Your CV</div>
          <Button size="sm" variant="outline" onClick={() => window.print()}>Print / Save as PDF</Button>
        </div>
        <div className="border border-gray-200 rounded-md p-6 bg-white">
          <div className="text-xl font-bold text-navy-900">Your Name</div>
          <div className="text-sm text-gray-500 mb-4">CREP Rating: {data.crepRating > 0 ? data.crepRating.toFixed(1) : "Not yet rated"}</div>

          <div className="mb-4">
            <div className="text-xs font-semibold text-navy-700 uppercase tracking-wide mb-1">Skills</div>
            <div className="text-sm text-gray-700">{data.skills.join(", ") || "Add skills via a completed training"}</div>
          </div>

          <div className="mb-4">
            <div className="text-xs font-semibold text-navy-700 uppercase tracking-wide mb-1">Trainings</div>
            {data.completedTrainings.map((t) => (
              <div key={t.id} className="text-sm text-gray-700">{t.title}</div>
            ))}
          </div>

          <div className="mb-4">
            <div className="text-xs font-semibold text-navy-700 uppercase tracking-wide mb-1">Internship Experience</div>
            {data.completedInternships.map((i) => (
              <div key={i.id} className="text-sm text-gray-700">{i.title} — {i.company}</div>
            ))}
          </div>

          <div>
            <div className="text-xs font-semibold text-navy-700 uppercase tracking-wide mb-1">Projects</div>
            {data.projects.map((p, i) => (
              <div key={i} className="text-sm text-gray-700">{p.title} — {p.description}</div>
            ))}
          </div>
        </div>
      </Card>

      <Card>
        <div className="section-heading mb-3">Interview Question Bank {primarySkill ? `— ${primarySkill}` : ""}</div>
        <ul className="space-y-2 list-disc list-inside">
          {questions.map((q, i) => (
            <li key={i} className="text-sm text-gray-700">{q}</li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
