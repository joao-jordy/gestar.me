import { getSession, type SessionUser } from "./session";

export async function requireSession() {
  const session = await getSession();
  if (!session) throw new Error("Não autorizado");
  return session;
}

export async function requireAdmin() {
  const session = await requireSession();
  if (session.role !== "ROLE_ADMIN") throw new Error("Permissão insuficiente");
  return session;
}

export function canDelete(session: SessionUser | null) {
  return session?.role === "ROLE_ADMIN";
}
