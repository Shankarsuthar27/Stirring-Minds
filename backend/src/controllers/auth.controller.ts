import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import User from "../models/User";
import { HttpError } from "../utils/httpError";
import { signToken } from "../utils/jwt";

function isEmailValid(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function register(req: Request, res: Response) {
  const { name, email, password } = (req.body ?? {}) as {
    name?: string;
    email?: string;
    password?: string;
  };

  if (!name || !email || !password) throw new HttpError(400, "name, email, password required");
  if (!isEmailValid(email)) throw new HttpError(400, "Invalid email");
  if (password.length < 6) throw new HttpError(400, "Password must be at least 6 chars");

  const existing = await User.findOne({ email });
  if (existing) throw new HttpError(409, "Email already exists");

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, passwordHash });

  const token = signToken(String(user._id));
  return res.status(201).json({
    user: { id: user._id, name: user.name, email: user.email, isVerified: user.isVerified },
    token
  });
}
export async function login(req: Request, res: Response) {
  const { email, password } = (req.body ?? {}) as { email?: string; password?: string };

  if (!email || !password) throw new HttpError(400, "email, password required");

  const user = await User.findOne({ email });
  if (!user) throw new HttpError(401, "Invalid credentials");

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) throw new HttpError(401, "Invalid credentials");

  const token = signToken(String(user._id));
  return res.json({
    user: { id: user._id, name: user.name, email: user.email, isVerified: user.isVerified },
    token
  });
}

export async function me(req: Request, res: Response) {
  const userId = req.userId;
  if (!userId) throw new HttpError(401, "Unauthorized");

  const user = await User.findById(userId).select("_id name email isVerified createdAt");
  if (!user) throw new HttpError(401, "Unauthorized");

  return res.json({ user });
}
