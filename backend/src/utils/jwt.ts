import jwt from "jsonwebtoken";

export function signToken(userId: string): string {
  const secret = process.env.JWT_SECRET;
  const expiresIn = Number(process.env.JWT_EXPIRES_IN_SECONDS || 604800);


  if (!secret) {
    throw new Error("JWT_SECRET is not defined");
  }

  return jwt.sign(
    { sub: userId },
    secret,
    { expiresIn }   // 👈 safe, string guaranteed
  );
}
