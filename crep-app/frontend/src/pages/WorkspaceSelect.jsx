import React from "react";
import { useNavigate } from "react-router-dom";
import Card from "../components/ui/Card.jsx";

const WORKSPACES = [
  { role: "student", title: "Student / Career Switcher", desc: "Explore careers, train, and build a verified Passport." },
  { role: "student", altLabel: "Graduate / Job Seeker", title: "Graduate / Job Seeker", desc: "Apply to internships and jobs matched to your skills.", subType: "graduate" },
  { role: "employer", title: "Employer", desc: "Search verified candidates and manage hiring." },
  { role: "institution", title: "Institution", desc: "Track cohort readiness and career outcomes." },
];

export default function WorkspaceSelect() {
  const navigate = useNavigate();

  function handleSelect(ws) {
    navigate(`/login/${ws.role}`, { state: { subType: ws.subType || null } });
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="max-w-3xl w-full">
        <div className="text-center mb-10">
          <div className="text-xl font-bold text-navy-900 mb-2">CREP</div>
          <h1 className="page-title">Which workspace are you signing in to?</h1>
          <p className="body-text mt-1">Choose one to continue — you'll only see tools relevant to your role.</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {WORKSPACES.map((ws, i) => (
            <button key={i} onClick={() => handleSelect(ws)} className="text-left">
              <Card className="hover:border-navy-400 hover:shadow-md transition-all cursor-pointer h-full">
                <div className="font-semibold text-navy-900">{ws.title}</div>
                <div className="text-sm text-gray-600 mt-1.5">{ws.desc}</div>
              </Card>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
