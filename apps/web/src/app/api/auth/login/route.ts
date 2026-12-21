import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { createSession, setSessionCookie } from "@/lib/auth/session";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    const host = request.headers.get("host");
    if (!host || new URL(origin).host !== host) {
      return NextResponse.json({ error: "Origem inválida." }, { status: 403 });
    }
  }
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (!email || !password) {
    return NextResponse.json({ error: "Informe e-mail e senha." }, { status: 400 });
  }

  const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
  if (!user || !user.active || !(await bcrypt.compare(password, user.passwordHash))) {
    return NextResponse.json({ error: "Credenciais inválidas." }, { status: 401 });
  }

  const token = await createSession({
    id: user.id,
    name: user.name,
    email: user.email,
    role:
      user.role === "ROLE_ADMIN" ||
      user.role === "ROLE_SECRETARIA" ||
      user.role === "ROLE_ESPECIALISTA" ||
      user.role === "ROLE_GESTOR"
        ? user.role
        : "ROLE_USER",
  });
  await setSessionCookie(token);
  return NextResponse.json({ ok: true });
}
