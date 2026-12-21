import { describe, expect, it } from "vitest";
import { canDelete } from "./authorization";
import type { SessionUser } from "./session";

describe("role helpers", () => {
  it("allows deletion only for administrators", () => {
    const admin: SessionUser = {
      id: 1,
      name: "Admin",
      email: "admin@example.com",
      role: "ROLE_ADMIN",
    };
    const secretary: SessionUser = { ...admin, role: "ROLE_SECRETARIA" };

    expect(canDelete(admin)).toBe(true);
    expect(canDelete(secretary)).toBe(false);
  });
});
