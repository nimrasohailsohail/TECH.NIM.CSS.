import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import { readDB, writeDB } from "./utils/db.js";

import authRoutes from "./routes/auth.js";
import studentRoutes from "./routes/student.js";
import employerRoutes from "./routes/employer.js";
import institutionRoutes from "./routes/institution.js";
import adminRoutes from "./routes/admin.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// One-time migration: hash any plaintext seed passwords on boot
async function hashSeedPasswords() {
  const db = readDB();
  let changed = false;
  for (const user of db.users) {
    if (!user.password.startsWith("$2")) {
      user.password = await bcrypt.hash(user.password, 10);
      changed = true;
    }
  }
  if (changed) writeDB(db);
}
await hashSeedPasswords();

app.get("/api/health", (req, res) => res.json({ ok: true, service: "CREP API" }));

app.use("/api/auth", authRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/employer", employerRoutes);
app.use("/api/institution", institutionRoutes);
app.use("/api/admin", adminRoutes);

app.use((req, res) => res.status(404).json({ error: "Not found" }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server" });
});

app.listen(PORT, () => {
  console.log(`CREP API running on http://localhost:${PORT}`);
  console.log("Demo logins (password: crep123 for all):");
  console.log("  student@crep.pk | employer@crep.pk | institution@crep.pk | admin@crep.pk");
});
