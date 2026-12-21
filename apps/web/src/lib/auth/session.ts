import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export type SessionUser = {
  id: number;
  name: string;
  email: string;
  role: "ROLE_ADMIN" | "ROLE_USER";
};

const COOKIE_NAME = "gestarme_session";

function secret() {
  const value =
    process.env.SESSION_SECRET ??
    (process.env.NODE_ENV === "development"
      ? "local-development-secret-change-before-production"
      : "");
  if (!value) throw new Error("SESSION_SECRET is required");
  return new TextEncoder().encode(value);
}

export async function createSession(user: SessionUser) {
  return new SignJWT({ user })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(secret());
}

export async function getSession(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, secret());
    return payload.user as SessionUser;
  } catch {
    return null;
  }
}

export async function setSessionCookie(token: string) {
  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
}

export async function clearSessionCookie() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}
