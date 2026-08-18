import express from "express";
import { nanoid } from "nanoid";
import { readDB, writeDB } from "../utils/db.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = express.Router();
router.use(requireAuth, requireRole("student"));

// ---- Dashboard ----
router.get("/dashboard", (req, res) => {
  const db = readDB();
  const uid = req.user.id;
  const enrollments = db.enrollments.filter((e) => e.userId === uid);
  const internshipApps = db.internshipApplications.filter((a) => a.userId === uid);
  const passport = db.passports[uid] || { skills: [], badges: [], crepRating: 0 };
  const passportFields = ["skills", "projects", "badges"];
  const filled = passportFields.filter((f) => (passport[f] || []).length > 0).length;
  const completion = Math.round((filled / passportFields.length) * 100);

  res.json({
    trainingsInProgress: enrollments.filter((e) => e.status === "in-progress").length,
    trainingsCompleted: enrollments.filter((e) => e.status === "completed").length,
    internshipsApplied: internshipApps.length,
    internshipsCompleted: internshipApps.filter((a) => a.status === "completed").length,
    passportCompletion: completion,
    crepRating: passport.crepRating || 0,
    recommendedNextStep:
      completion < 100
        ? "Complete your Passport by adding a project or applying to an internship."
        : "Your Passport is strong — start applying to matched jobs.",
  });
});

// ---- Career Discovery ----
router.get("/career-discovery", (req, res) => {
  const db = readDB();
  const user = db.users.find((u) => u.id === req.user.id);
  const type = user?.studentType || "university";

  let result = {};
  if (type === "post-matric") {
    result = {
      mode: "post-matric",
      title: "Stream & Subject Guidance",
      suggestions: [
        { name: "FSc Pre-Engineering", why: "Strong fit for engineering & computer science degrees." },
        { name: "ICS (Computer Science)", why: "Direct path into software, data, and IT careers." },
        { name: "I.Com", why: "Good foundation for business, finance, and commerce careers." },
      ],
    };
  } else if (type === "university") {
    result = {
      mode: "university",
      title: "Applied Mini-Project Suggestions",
      suggestions: [
        { name: "Build a departmental attendance system", why: "Maps to your CS coursework and adds a portfolio project." },
        { name: "Analyze a public PKR dataset in Excel/SQL", why: "Builds data analysis skills relevant to most entry roles." },
        { name: "Design a mobile app wireframe in Figma", why: "Useful even outside design roles for product thinking." },
      ],
    };
  } else if (type === "graduate") {
    result = {
      mode: "graduate",
      title: "Job-Ready Next Steps",
      suggestions: [
        { name: "Complete one verified skill training", why: "Verified skills significantly raise your CREP Rating visibility." },
        { name: "Apply to 3 internships in your target field", why: "Bridges the experience gap employers look for." },
        { name: "Publish your Passport publicly", why: "Employers can discover and rate you directly." },
      ],
    };
  } else {
    result = {
      mode: "switcher",
      title: "Skills & Interest Assessment",
      suggestions: [
        { name: "QA / Manual Testing", timeline: "6-8 weeks to job-ready", why: "Low barrier to entry, high demand in Pakistani software houses." },
        { name: "Digital Marketing", timeline: "6-10 weeks to job-ready", why: "Transferable skills, strong freelance and full-time demand." },
        { name: "UI/UX Design", timeline: "8-12 weeks to job-ready", why: "Creative + technical hybrid, growing demand in product teams." },
        { name: "No-Code Development", timeline: "4-6 weeks to job-ready", why: "Fast path into building real products without a CS background." },
        { name: "IT Support", timeline: "4-6 weeks to job-ready", why: "High volume of entry-level openings across all industries." },
        { name: "Data Analysis", timeline: "8-10 weeks to job-ready", why: "In-demand analytical skill applicable across every industry." },
      ],
    };
  }
  res.json(result);
});

// ---- Trainings ----
router.get("/trainings", (req, res) => {
  const db = readDB();
  const myEnrollments = db.enrollments.filter((e) => e.userId === req.user.id);
  const trainings = db.trainings.map((t) => ({
    ...t,
    enrollment: myEnrollments.find((e) => e.trainingId === t.id) || null,
  }));
  res.json(trainings);
});

router.post("/trainings/:id/enroll", (req, res) => {
  const db = readDB();
  const training = db.trainings.find((t) => t.id === req.params.id);
  if (!training) return res.status(404).json({ error: "Training not found" });
  const existing = db.enrollments.find((e) => e.userId === req.user.id && e.trainingId === training.id);
  if (existing) return res.status(409).json({ error: "Already enrolled" });
  const enrollment = { id: `en-${nanoid(8)}`, userId: req.user.id, trainingId: training.id, status: "in-progress", progress: 0 };
  db.enrollments.push(enrollment);
  writeDB(db);
  res.status(201).json(enrollment);
});

// ---- Internships ----
router.get("/internships", (req, res) => {
  const db = readDB();
  const myApps = db.internshipApplications.filter((a) => a.userId === req.user.id);
  const internships = db.internships.map((i) => ({
    ...i,
    application: myApps.find((a) => a.internshipId === i.id) || null,
  }));
  res.json(internships);
});

router.post("/internships/:id/apply", (req, res) => {
  const db = readDB();
  const internship = db.internships.find((i) => i.id === req.params.id);
  if (!internship) return res.status(404).json({ error: "Internship not found" });
  const existing = db.internshipApplications.find((a) => a.userId === req.user.id && a.internshipId === internship.id);
  if (existing) return res.status(409).json({ error: "Already applied" });
  const application = { id: `ia-${nanoid(8)}`, userId: req.user.id, internshipId: internship.id, status: "applied" };
  db.internshipApplications.push(application);
  writeDB(db);
  res.status(201).json(application);
});

// ---- Jobs ----
router.get("/jobs", (req, res) => {
  const db = readDB();
  const passport = db.passports[req.user.id] || { skills: [] };
  const myApps = db.jobApplications.filter((a) => a.userId === req.user.id);
  const jobs = db.jobs.map((j) => ({
    ...j,
    matched: j.skills.some((s) => passport.skills.includes(s)),
    application: myApps.find((a) => a.jobId === j.id) || null,
  }));
  jobs.sort((a, b) => (b.matched === a.matched ? 0 : b.matched ? 1 : -1));
  res.json(jobs);
});

router.post("/jobs/:id/apply", (req, res) => {
  const db = readDB();
  const job = db.jobs.find((j) => j.id === req.params.id);
  if (!job) return res.status(404).json({ error: "Job not found" });
  const existing = db.jobApplications.find((a) => a.userId === req.user.id && a.jobId === job.id);
  if (existing) return res.status(409).json({ error: "Already applied" });
  const application = { id: `ja-${nanoid(8)}`, userId: req.user.id, jobId: job.id, status: "applied" };
  db.jobApplications.push(application);
  writeDB(db);
  res.status(201).json(application);
});

// ---- Passport ----
router.get("/passport", (req, res) => {
  const db = readDB();
  const passport = db.passports[req.user.id] || { skills: [], projects: [], badges: [], crepRating: 0, ratingBreakdown: {} };
  const trainings = db.enrollments.filter((e) => e.userId === req.user.id && e.status === "completed")
    .map((e) => db.trainings.find((t) => t.id === e.trainingId)).filter(Boolean);
  const internships = db.internshipApplications.filter((a) => a.userId === req.user.id && a.status === "completed")
    .map((a) => db.internships.find((i) => i.id === a.internshipId)).filter(Boolean);
  res.json({ ...passport, completedTrainings: trainings, completedInternships: internships });
});

router.post("/passport/project", (req, res) => {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ error: "Project title is required" });
  const db = readDB();
  if (!db.passports[req.user.id]) {
    db.passports[req.user.id] = { skills: [], projects: [], badges: [], crepRating: 0, ratingBreakdown: {} };
  }
  db.passports[req.user.id].projects.push({ title, description: description || "" });
  writeDB(db);
  res.status(201).json(db.passports[req.user.id]);
});

// ---- Verification ----
router.get("/verification", (req, res) => {
  const db = readDB();
  res.json(db.verifications.filter((v) => v.userId === req.user.id));
});

router.post("/verification", (req, res) => {
  const { type, label, evidence } = req.body;
  if (!type || !label) return res.status(400).json({ error: "Type and label are required" });
  const db = readDB();
  const submission = {
    id: `v-${nanoid(8)}`,
    userId: req.user.id,
    type,
    label,
    evidence: evidence || "",
    status: "pending",
    submittedAt: new Date().toISOString().slice(0, 10),
  };
  db.verifications.push(submission);
  writeDB(db);
  res.status(201).json(submission);
});

export default router;
