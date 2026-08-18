import express from "express";
import { readDB, writeDB } from "../utils/db.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = express.Router();
router.use(requireAuth, requireRole("admin"));

router.get("/dashboard", (req, res) => {
  const db = readDB();
  res.json({
    totalUsers: db.users.length,
    byRole: {
      student: db.users.filter((u) => u.role === "student").length,
      employer: db.users.filter((u) => u.role === "employer").length,
      institution: db.users.filter((u) => u.role === "institution").length,
      admin: db.users.filter((u) => u.role === "admin").length,
    },
    pendingVerifications: db.verifications.filter((v) => v.status === "pending").length,
    activePostings: db.jobs.length + db.internships.length,
  });
});

router.get("/verification-queue", (req, res) => {
  const db = readDB();
  const pending = db.verifications
    .filter((v) => v.status === "pending")
    .map((v) => {
      const user = db.users.find((u) => u.id === v.userId);
      return { ...v, studentName: user?.name || "Unknown" };
    });
  res.json(pending);
});

router.patch("/verification-queue/:id", (req, res) => {
  const { status } = req.body; // "verified" | "rejected"
  const db = readDB();
  const v = db.verifications.find((x) => x.id === req.params.id);
  if (!v) return res.status(404).json({ error: "Submission not found" });
  v.status = status;

  if (status === "verified") {
    const passport = db.passports[v.userId] || { skills: [], projects: [], badges: [], crepRating: 0 };
    const badge = `Verified ${v.type === "skill" ? "Skill" : v.type === "course" ? "Course" : "Internship"}: ${v.label}`;
    if (!passport.badges.includes(badge)) passport.badges.push(badge);
    if (v.type === "skill" && !passport.skills.includes(v.label)) passport.skills.push(v.label);
    db.passports[v.userId] = passport;
  }
  writeDB(db);
  res.json(v);
});

router.get("/postings", (req, res) => {
  const db = readDB();
  const jobs = db.jobs.map((j) => ({ ...j, kind: "job" }));
  const internships = db.internships.map((i) => ({ ...i, kind: "internship" }));
  res.json([...jobs, ...internships]);
});

router.delete("/postings/:kind/:id", (req, res) => {
  const { kind, id } = req.params;
  const db = readDB();
  if (kind === "job") db.jobs = db.jobs.filter((j) => j.id !== id);
  else db.internships = db.internships.filter((i) => i.id !== id);
  writeDB(db);
  res.json({ ok: true });
});

router.get("/stats", (req, res) => {
  const db = readDB();
  res.json({
    usersByWorkspace: [
      { workspace: "Student", count: db.users.filter((u) => u.role === "student").length },
      { workspace: "Employer", count: db.users.filter((u) => u.role === "employer").length },
      { workspace: "Institution", count: db.users.filter((u) => u.role === "institution").length },
    ],
    trainingsCompleted: db.enrollments.filter((e) => e.status === "completed").length,
    internshipsFilled: db.internshipApplications.filter((a) => a.status === "completed").length,
    jobsFilled: db.jobApplications.filter((a) => a.status === "offer").length,
    totalTrainings: db.trainings.length,
    totalInternshipPostings: db.internships.length,
    totalJobPostings: db.jobs.length,
  });
});

export default router;
