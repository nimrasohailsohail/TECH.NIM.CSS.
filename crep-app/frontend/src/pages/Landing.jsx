import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button.jsx";

export default function Landing() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="px-8 py-5 flex items-center justify-between border-b border-gray-100">
        <span className="text-xl font-bold text-navy-900 tracking-tight">CREP</span>
        <Button variant="outline" size="sm" onClick={() => navigate("/workspaces")}>
          Log in
        </Button>
      </header>

      <main className="flex-1 flex items-center">
        <div className="max-w-5xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block text-xs font-semibold text-accent-700 bg-accent-50 border border-accent-200 rounded-full px-3 py-1 mb-4">
              Career readiness, verified
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-navy-900 leading-tight">
              Verified skills. Real hiring outcomes.
            </h1>
            <p className="mt-5 text-gray-600 text-lg leading-relaxed">
              CREP connects students, graduates, employers, and institutions across Pakistan
              through one system: real training, real internships, verified skill Passports,
              and a CREP Rating employers can trust.
            </p>
            <div className="mt-8 flex gap-3">
              <Button size="lg" onClick={() => navigate("/workspaces")}>
                Get Started
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate("/workspaces")}>
                I already have an account
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { title: "Students", desc: "Build a verified skill Passport employers trust." },
              { title: "Graduates", desc: "Turn training and internships into real offers." },
              { title: "Employers", desc: "Hire faster with verified, rated candidates." },
              { title: "Institutions", desc: "Track cohort-wide career readiness." },
            ].map((c) => (
              <div key={c.title} className="rounded-lg border border-gray-200 p-5 bg-gray-50">
                <div className="font-semibold text-navy-900">{c.title}</div>
                <div className="text-sm text-gray-600 mt-1">{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="px-8 py-6 text-center text-xs text-gray-400 border-t border-gray-100">
        CREP — Career Readiness & Verified-Hiring Platform for Pakistan
      </footer>
    </div>
  );
}
