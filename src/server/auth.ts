import { getCookie, setCookie } from "h3";
import jwt from "jsonwebtoken";
import { db } from "./db";
import { getRequestEvent } from "solid-js/web";

const SECRET = process.env.SESSION_SECRET || "your-super-secret-session-key-must-be-at-least-32-chars";

export async function getUser() {
  const event = getRequestEvent();
  if (!event) return null;
  const token = getCookie(event.nativeEvent as any, "auth_token");
  if (!token) return null;

  try {
    const decoded = jwt.verify(token, SECRET) as { userId: string };
    const user = await db.user.findUnique({ where: { id: decoded.userId } });
    if (!user) return null;
    return user;
  } catch (error) {
    return null;
  }
}

export async function login(userId: string) {
  const event = getRequestEvent();
  if (!event) return;
  const token = jwt.sign({ userId }, SECRET, { expiresIn: "1d" });
  setCookie(event.nativeEvent as any, "auth_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24, // 1 day
  });
}

export async function logout() {
  const event = getRequestEvent();
  if (!event) return;
  setCookie(event.nativeEvent as any, "auth_token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}
