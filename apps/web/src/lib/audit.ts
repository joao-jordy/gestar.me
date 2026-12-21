import { db } from "@/lib/db";
import { auditEvents } from "@/lib/db/schema";
import type { SessionUser } from "@/lib/auth/session";

export async function recordAudit(
  actor: SessionUser,
  action: "CREATE" | "UPDATE" | "DELETE",
  entityType: string,
  entityId: number | string,
) {
  await db.insert(auditEvents).values({
    actorId: actor.id,
    actorEmail: actor.email,
    action,
    entityType,
    entityId: String(entityId),
  });
}
