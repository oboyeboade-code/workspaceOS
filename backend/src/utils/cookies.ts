import type { Response } from "express";

// The frontend reaches the API through a same-origin proxy (/api → Render, see
// frontend/vercel.json), so the cookie is first-party and "lax" is enough.
// Set COOKIE_SAMESITE=none only if the frontend calls the API on another domain.
const sameSite = process.env.COOKIE_SAMESITE === "none" ? ("none" as const) : ("lax" as const);

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: true,
  sameSite,
  path: "/",
};

export const setAuthCookie = (res: Response, token: string): void => {
  res.cookie("token", token, {
    ...COOKIE_OPTIONS,
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  });
};

export const clearAuthCookie = (res: Response): void => {
  res.clearCookie("token", COOKIE_OPTIONS);
};
