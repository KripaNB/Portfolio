import bcrypt from "bcryptjs";
import { Router } from "express";
import { z } from "zod";
import { db } from "../db";
import { unauthorized } from "../lib/errors";
import { parse, requireAuth, signToken } from "../lib/helpers";

export const authRouter = Router();

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

type UserRow = { id: number; name: string; email: string; role: "user" | "admin"; created_at: string };
const publicUser = (u: UserRow) => ({ id: u.id, name: u.name, email: u.email, role: u.role, createdAt: u.created_at });

authRouter.post("/login", (req, res) => {
  const { email, password } = parse(loginSchema, req.body);
  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email) as
    | (UserRow & { password_hash: string })
    | undefined;
  // Same message for unknown email and wrong password to avoid user enumeration.
  if (!user || !bcrypt.compareSync(password, user.password_hash)) throw unauthorized("Invalid email or password");
  res.json({ token: signToken(user), user: publicUser(user) });
});

authRouter.get("/me", requireAuth, (req, res) => {
  const user = db.prepare("SELECT * FROM users WHERE id = ?").get(req.user!.id) as UserRow;
  res.json(publicUser(user));
});
