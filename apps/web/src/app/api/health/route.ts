import postgres from "postgres";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET() {
  const connectionString =
    process.env.DATABASE_URL ??
    "postgresql://gestarme:gestarme@127.0.0.1:5432/gestarme";
  const sql = postgres(connectionString, { max: 1 });

  try {
    await sql`SELECT 1`;
    return NextResponse.json({ status: "UP" });
  } catch {
    return NextResponse.json({ status: "DOWN" }, { status: 503 });
  } finally {
    await sql.end();
  }
}
