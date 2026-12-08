import { describe, expect, it } from "vitest";
import { inviteSchema, joinSchema, safeNext, signupSchema } from "./schemas";

describe("safeNext", () => {
  it("allows our own pages", () => {
    expect(safeNext("/team")).toBe("/team");
    expect(safeNext("/join/abc123")).toBe("/join/abc123");
  });
  it("blocks redirects to other websites", () => {
    expect(safeNext("https://evil.example")).toBe("/today");
    expect(safeNext("//evil.example")).toBe("/today");
    expect(safeNext("/\\evil.example")).toBe("/today");
    expect(safeNext("")).toBe("/today");
    expect(safeNext(null, "/onboarding")).toBe("/onboarding");
  });
});

describe("signupSchema", () => {
  const good = {
    companyName: "  QuickDrop  ",
    industry: "Delivery",
    fullName: "Dana Owner",
    phone: "",
    email: "Dana@Example.com ",
    password: "correct-horse",
  };
  it("cleans up valid input", () => {
    const r = signupSchema.parse(good);
    expect(r.companyName).toBe("QuickDrop");
    expect(r.email).toBe("dana@example.com");
    expect(r.phone).toBeUndefined();
  });
  it("rejects short passwords, bad emails and unknown industries", () => {
    const r = signupSchema.safeParse({ ...good, password: "short", email: "nope", industry: "Crypto" });
    expect(r.success).toBe(false);
    const fields = r.success ? [] : r.error.issues.map((i) => i.path[0]);
    expect(fields).toEqual(expect.arrayContaining(["password", "email", "industry"]));
  });
  it("rejects phone numbers with letters", () => {
    expect(signupSchema.safeParse({ ...good, phone: "call me" }).success).toBe(false);
  });
});

describe("joinSchema & inviteSchema", () => {
  it("only accepts invite codes in the expected format", () => {
    expect(joinSchema.safeParse({ inviteCode: "a1b2c3d4e5f6a7b8c9", fullName: "Dee" }).success).toBe(true);
    expect(joinSchema.safeParse({ inviteCode: "'; drop table--", fullName: "Dee" }).success).toBe(false);
  });
  it("never lets an invite create an owner", () => {
    expect(inviteSchema.safeParse({ fullName: "X", role: "owner" }).success).toBe(false);
  });
});
