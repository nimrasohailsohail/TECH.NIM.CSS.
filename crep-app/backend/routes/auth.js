import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { nanoid } from "nanoid";
import { readDB, writeDB } from "../utils/db.js";
import { JWT_SECRET } from "../middleware/auth.js";

const router = express.Router();

function signToken(user) {
  return jwt.sign(
    { id: user.id, role: user.role, name: user.name, email: user.email },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

function publicUser(user) {
  const { password, ...rest } = user;
  return rest;
}

router.post("/signup", async (req, res) => {
  const { role, name, email, password, ...extra } = req.body;
  if (!role || !name || !email || !password) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  const validRoles = ["student", "employer", "institution"];
  if (!validRoles.includes(role)) {
    return res.status(400).json({ error: "Invalid workspace role" });
  }

  const db = readDB();
  const exists = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return res.status(409).json({ error: "An account with this email already exists" });
  }

  const hashed = await bcrypt.hash(password, 10);
  const newUser = {
    id: `u-${nanoid(10)}`,
    role,
    name,
    email,
    password: hashed,
    createdAt: new Date().toISOString().slice(0, 10),
    ...extra,
  };
  db.users.push(newUser);

  if (role === "student") {
    db.passports[newUser.id] = {
      skills: [],
      projects: [],
      badges: [],
      crepRating: 0,
      ratingBreakdown: { reliability: 0, skillAccuracy: 0, communication: 0 },
      publicSlug: `${name.toLowerCase().replace(/\s+/g, "-")}-crep`,
    };
  }

  writeDB(db);
  const token = signToken(newUser);
  res.status(201).json({ token, user: publicUser(newUser) });
});

router.post("/login", async (req, res) => {
  const { email, password, role } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }
  const db = readDB();
  const user = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) return res.status(401).json({ error: "Invalid email or password" });

  if (role && user.role !== role) {
    return res.status(403).json({ error: `This account belongs to the ${user.role} workspace, not ${role}.` });
  }

  const isHashed = user.password.startsWith("$2");
  const valid = isHashed
    ? await bcrypt.compare(password, user.password)
    : password === user.password;
  if (!valid) return res.status(401).json({ error: "Invalid email or password" });

  const token = signToken(user);
  res.json({ token, user: publicUser(user) });
});

router.get("/me", (req, res) => {
  // lightweight helper used by frontend to re-validate token payload shape
  res.json({ ok: true });
});

export default router;
