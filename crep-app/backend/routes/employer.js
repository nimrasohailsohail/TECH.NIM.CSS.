import express from "express";
import { nanoid } from "nanoid";
import { readDB, writeDB } from "../utils/db.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = express.Router();
router.use(requireAuth, requireRole("employer"));

function candidateSummary(db, user) {
  const passport = db.passports[user.id] || { skills: [], badges: [], crepRating: 0 };
  return {
    id: user.id,
    name: user.name,
    educationLevel: user.educationLevel || "",
    skills: passport.skills || [],
    badges: passport.badges || [],
    crepRating: passport.crepRating || 0,
    verifiedCount: (passport.badges || []).filter((b) => b.startsWith("Verified")).length,
  };
}

router.get("/dashboard", (req, res) => {
  const db = readDB();
  const myPostingsJobs = db.jobs.filter((j) => j.employerId === req.user.id);
  const myPostingsInternships = db.internships.filter((i) => i.employerId === req.user.id);
  const jobIds = myPostingsJobs.map((j) => j.id);
  const internshipIds = myPostingsInternships.map((i) => i.id);
  const newApplicants =
    db.jobApplications.filter((a) => jobIds.includes(a.jobId)).length +
    db.internshipApplications.filter((a) => internshipIds.includes(a.internshipId)).length;
  const shortlisted = db.jobApplications.filter((a) => jobIds.includes(a.jobId) && a.status === "shortlisted").length;

  res.json({
    activePostings: myPostingsJobs.length + myPostingsInternships.length,
    newApplicants,
    shortlisted,
    totalCandidatesInPool: db.users.filter((u) => u.role === "student").length,
  });
});

router.get("/candidates", (req, res) => {
  const db = readDB();
  const { skill, minRating } = req.query;
  let students = db.users.filter((u) => u.role === "student");
  let candidates = students.map((s) => candidateSummary(db, s));
  if (skill) {
    candidates = candidates.filter((c) => c.skills.some((s) => s.toLowerCase().includes(String(skill).toLowerCase())));
  }
  if (minRating) {
    candidates = candidates.filter((c) => c.crepRating >= Number(minRating));
  }
  candidates.sort((a, b) => b.crepRating - a.crepRating);
  res.json(candidates);
});

router.get("/candidates/:id", (req, res) => {
  const db = readDB();
  const user = db.users.find((u) => u.id === req.params.id && u.role === "student");
  if (!user) return res.status(404).json({ error: "Candidate not found" });
  const passport = db.passports[user.id] || { skills: [], projects: [], badges: [], crepRating: 0, ratingBreakdown: {} };
  const completedTrainings = db.enrollments.filter((e) => e.userId === user.id && e.status === "completed")
    .map((e) => db.trainings.find((t) => t.id === e.trainingId)).filter(Boolean);
  const completedInternships = db.internshipApplications.filter((a) => a.userId === user.id && a.status === "completed")
    .map((a) => db.internships.find((i) => i.id === a.internshipId)).filter(Boolean);
  const reviews = db.ratings.filter((r) => r.candidateId === user.id);
  res.json({
    id: user.id,
    name: user.name,
    email: user.email,
    educationLevel: user.educationLevel || "",
    ...passport,
    completedTrainings,
    completedInternships,
    reviews,
  });
});

router.get("/postings", (req, res) => {
  const db = readDB();
  const jobs = db.jobs.filter((j) => j.employerId === req.user.id).map((j) => ({ ...j, kind: "job" }));
  const internships = db.internships.filter((i) => i.employerId === req.user.id).map((i) => ({ ...i, kind: "internship" }));
  res.json([...jobs, ...internships]);
});

router.post("/postings", (req, res) => {
  const { kind, title, location, skills, ratingThreshold, salary, stipend, description } = req.body;
  if (!kind || !title) return res.status(400).json({ error: "Kind and title are required" });
  const db = readDB();
  const employer = db.users.find((u) => u.id === req.user.id);
  if (kind === "job") {
    const job = {
      id: `job-${nanoid(8)}`,
      title,
      company: employer.companyName,
      location: location || "",
      salary: salary || "",
      skills: skills || [],
      employerId: req.user.id,
      ratingThreshold: ratingThreshold || 0,
    };
    db.jobs.push(job);
    writeDB(db);
    return res.status(201).json({ ...job, kind: "job" });
  } else {
    const internship = {
      id: `in-${nanoid(8)}`,
      title,
      company: employer.companyName,
      location: location || "",
      stipend: stipend || "",
      skills: skills || [],
      employerId: req.user.id,
      description: description || "",
    };
    db.internships.push(internship);
    writeDB(db);
    return res.status(201).json({ ...internship, kind: "internship" });
  }
});

router.get("/applicants", (req, res) => {
  const db = readDB();
  const jobIds = db.jobs.filter((j) => j.employerId === req.user.id).map((j) => j.id);
  const internshipIds = db.internships.filter((i) => i.employerId === req.user.id).map((i) => i.id);

  const jobApplicants = db.jobApplications
    .filter((a) => jobIds.includes(a.jobId))
    .map((a) => {
      const job = db.jobs.find((j) => j.id === a.jobId);
      const student = db.users.find((u) => u.id === a.userId);
      return { ...a, postingTitle: job?.title, kind: "job", candidate: candidateSummary(db, student) };
    });
  const internshipApplicants = db.internshipApplications
    .filter((a) => internshipIds.includes(a.internshipId))
    .map((a) => {
      const internship = db.internships.find((i) => i.id === a.internshipId);
      const student = db.users.find((u) => u.id === a.userId);
      return { ...a, postingTitle: internship?.title, kind: "internship", candidate: candidateSummary(db, student) };
    });

  res.json([...jobApplicants, ...internshipApplicants]);
});

router.patch("/applicants/:kind/:id", (req, res) => {
  const { kind, id } = req.params;
  const { status } = req.body;
  const db = readDB();
  const list = kind === "job" ? db.jobApplications : db.internshipApplications;
  const app = list.find((a) => a.id === id);
  if (!app) return res.status(404).json({ error: "Application not found" });
  app.status = status;
  writeDB(db);
  res.json(app);
});

router.post("/ratings", (req, res) => {
  const { candidateId, reliability, skillAccuracy, communication, review } = req.body;
  if (!candidateId) return res.status(400).json({ error: "candidateId is required" });
  const db = readDB();
  const rating = {
    id: `r-${nanoid(8)}`,
    employerId: req.user.id,
    candidateId,
    reliability: Number(reliability),
    skillAccuracy: Number(skillAccuracy),
    communication: Number(communication),
    review: review || "",
    createdAt: new Date().toISOString().slice(0, 10),
  };
  db.ratings.push(rating);

  const allRatings = db.ratings.filter((r) => r.candidateId === candidateId);
  const avg = (key) => allRatings.reduce((sum, r) => sum + r[key], 0) / allRatings.length;
  const passport = db.passports[candidateId] || { skills: [], projects: [], badges: [] };
  passport.ratingBreakdown = {
    reliability: Number(avg("reliability").toFixed(1)),
    skillAccuracy: Number(avg("skillAccuracy").toFixed(1)),
    communication: Number(avg("communication").toFixed(1)),
  };
  passport.crepRating = Number(
    ((passport.ratingBreakdown.reliability + passport.ratingBreakdown.skillAccuracy + passport.ratingBreakdown.communication) / 3).toFixed(1)
  );
  db.passports[candidateId] = passport;

  writeDB(db);
  res.status(201).json(rating);
});

router.get("/ratings", (req, res) => {
  const db = readDB();
  const myRatings = db.ratings.filter((r) => r.employerId === req.user.id).map((r) => {
    const candidate = db.users.find((u) => u.id === r.candidateId);
    return { ...r, candidateName: candidate?.name || "Unknown" };
  });
  res.json(myRatings);
});

export default router;
