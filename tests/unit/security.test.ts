import { describe, expect, it } from "vitest";
import {
  createContentSecurityPolicy,
  SECURITY_HEADERS,
} from "@/lib/security";

describe("createContentSecurityPolicy", () => {
  it("creates a strict production policy", () => {
    const policy = createContentSecurityPolicy("nonce-value", false);

    expect(policy).toContain("script-src 'self' 'nonce-nonce-value' 'strict-dynamic'");
    expect(policy).not.toContain("'unsafe-eval'");
    expect(policy).toContain("frame-ancestors 'none'");
    expect(policy).toContain("upgrade-insecure-requests");
    expect(policy).toContain("https://cdn-images-1.medium.com");
  });

  it("permits development tooling without weakening production", () => {
    const policy = createContentSecurityPolicy("dev-nonce", true);

    expect(policy).toContain("'unsafe-eval'");
    expect(policy).toContain("connect-src 'self' ws: wss: http: https:");
    expect(policy).not.toContain("upgrade-insecure-requests");
  });
});

describe("SECURITY_HEADERS", () => {
  it("includes transport, clickjacking, MIME, and browser capability controls", () => {
    const headers = new Map(
      SECURITY_HEADERS.map(({ key, value }) => [key, value]),
    );

    expect(headers.get("Strict-Transport-Security")).toContain(
      "includeSubDomains",
    );
    expect(headers.get("X-Frame-Options")).toBe("DENY");
    expect(headers.get("X-Content-Type-Options")).toBe("nosniff");
    expect(headers.get("Permissions-Policy")).toContain("camera=()");
  });
});
