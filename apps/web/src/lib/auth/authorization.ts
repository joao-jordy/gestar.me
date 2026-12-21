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

export async function requireGestanteWrite() {
  const session = await requireSession();
  if (!["ROLE_ADMIN", "ROLE_SECRETARIA", "ROLE_ESPECIALISTA"].includes(session.role)) {
    throw new Error("Permissão insuficiente");
  }
  return session;
}

export async function requireClinicalWrite() {
  const session = await requireSession();
  if (!["ROLE_ADMIN", "ROLE_ESPECIALISTA"].includes(session.role)) {
    throw new Error("Permissão insuficiente");
  }
  return session;
}

export function canDelete(session: SessionUser | null) {
  return session?.role === "ROLE_ADMIN";
}
