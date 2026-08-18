import express from "express";
import { nanoid } from "nanoid";
import { readDB, writeDB } from "../utils/db.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = express.Router();
router.use(requireAuth, requireRole("institution"));

function studentProgress(db, studentId) {
  const student = db.users.find((u) => u.id === studentId);
  if (!student) return null;
  const passport = db.passports[studentId] || { skills: [], projects: [], badges: [], crepRating: 0 };
  const trainingsCompleted = db.enrollments.filter((e) => e.userId === studentId && e.status === "completed").length;
  const internshipsSecured = db.internshipApplications.filter(
    (a) => a.userId === studentId && ["accepted", "in-progress", "completed"].includes(a.status)
  ).length;
  const fields = ["skills", "projects", "badges"];
  const filled = fields.filter((f) => (passport[f] || []).length > 0).length;
  const passportCompletion = Math.round((filled / fields.length) * 100);
  return {
    id: student.id,
    name: student.name,
    educationLevel: student.educationLevel || "",
    trainingsCompleted,
    internshipsSecured,
    passportCompletion,
    crepRating: passport.crepRating || 0,
  };
}

router.get("/dashboard", (req, res) => {
  const db = readDB();
  const cohorts = db.cohorts.filter((c) => c.institutionId === req.user.id);
  const allStudentIds = [...new Set(cohorts.flatMap((c) => c.studentIds))];
  const progresses = allStudentIds.map((id) => studentProgress(db, id)).filter(Boolean);
  const avgReadiness = progresses.length
    ? Math.round(progresses.reduce((s, p) => s + p.passportCompletion, 0) / progresses.length)
    : 0;

  res.json({
    cohortCount: cohorts.length,
    studentCount: allStudentIds.length,
    overallReadinessScore: avgReadiness,
    recentActivity: [
      `${progresses.filter((p) => p.trainingsCompleted > 0).length} students completed at least one training`,
      `${progresses.filter((p) => p.internshipsSecured > 0).length} students secured an internship`,
    ],
  });
});

router.get("/cohorts", (req, res) => {
  const db = readDB();
  const cohorts = db.cohorts.filter((c) => c.institutionId === req.user.id).map((c) => ({
    ...c,
    studentCount: c.studentIds.length,
  }));
  res.json(cohorts);
});

router.post("/cohorts", (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "Cohort name is required" });
  const db = readDB();
  const cohort = { id: `co-${nanoid(8)}`, institutionId: req.user.id, name, studentIds: [] };
  db.cohorts.push(cohort);
  writeDB(db);
  res.status(201).json(cohort);
});

router.post("/cohorts/:id/invite", (req, res) => {
  const { email } = req.body;
  const db = readDB();
  const cohort = db.cohorts.find((c) => c.id === req.params.id && c.institutionId === req.user.id);
  if (!cohort) return res.status(404).json({ error: "Cohort not found" });
  const student = db.users.find((u) => u.email.toLowerCase() === (email || "").toLowerCase() && u.role === "student");
  if (!student) return res.status(404).json({ error: "No student account found with that email" });
  if (!cohort.studentIds.includes(student.id)) cohort.studentIds.push(student.id);
  writeDB(db);
  res.json(cohort);
});

router.get("/students", (req, res) => {
  const db = readDB();
  const cohorts = db.cohorts.filter((c) => c.institutionId === req.user.id);
  const allStudentIds = [...new Set(cohorts.flatMap((c) => c.studentIds))];
  res.json(allStudentIds.map((id) => studentProgress(db, id)).filter(Boolean));
});

router.get("/analytics", (req, res) => {
  const db = readDB();
  const cohorts = db.cohorts.filter((c) => c.institutionId === req.user.id);
  const trend = cohorts.map((c) => {
    const progresses = c.studentIds.map((id) => studentProgress(db, id)).filter(Boolean);
    const avg = progresses.length
      ? Math.round(progresses.reduce((s, p) => s + p.passportCompletion, 0) / progresses.length)
      : 0;
    const avgRating = progresses.length
      ? Number((progresses.reduce((s, p) => s + p.crepRating, 0) / progresses.length).toFixed(1))
      : 0;
    return { cohort: c.name, readiness: avg, avgCrepRating: avgRating, studentCount: c.studentIds.length };
  });
  res.json(trend);
});

export default router;
