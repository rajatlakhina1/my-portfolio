import { describe, expect, it } from "vitest";
import {
  buildContactEmail,
  createFixedWindowLimiter,
  escapeHtml,
  validateContactPayload,
} from "@/lib/contact";

const valid = {
  name: " Rajat ",
  email: "RAJAT@example.com ",
  subject: " Hello ",
  message: "Let’s build.\nSafely.",
  website: "",
};

describe("validateContactPayload", () => {
  it("normalizes valid contact messages", () => {
    expect(validateContactPayload(valid)).toEqual({
      ok: true,
      value: {
        name: "Rajat",
        email: "rajat@example.com",
        subject: "Hello",
        message: "Let’s build.\nSafely.",
      },
    });
  });

  it.each([
    [null, "Invalid request body"],
    [[], "Invalid request body"],
    [{ ...valid, website: "spam.example" }, "Unable to send message"],
    [{ ...valid, name: "" }, "Missing required fields"],
    [{ ...valid, email: "" }, "Missing required fields"],
    [{ ...valid, message: "" }, "Missing required fields"],
    [{ ...valid, name: "n".repeat(81) }, "Name is too long"],
    [{ ...valid, email: "invalid" }, "Invalid email address"],
    [{ ...valid, email: `${"a".repeat(250)}@x.io` }, "Invalid email address"],
    [{ ...valid, subject: "s".repeat(121) }, "Subject is too long"],
    [{ ...valid, message: "m".repeat(5001) }, "Message is too long"],
  ])("rejects invalid input", (input, error) => {
    expect(validateContactPayload(input)).toEqual({ ok: false, error });
  });

  it("treats non-string properties as missing", () => {
    expect(validateContactPayload({ ...valid, name: 42 })).toEqual({
      ok: false,
      error: "Missing required fields",
    });
  });
});

describe("contact email rendering", () => {
  it("escapes HTML and strips header newlines", () => {
    const content = buildContactEmail({
      name: '<Rajat & "team">',
      email: "hello@example.com",
      subject: "New\r\nMission",
      message: "<script>alert('x')</script>\nnext",
    });

    expect(content.subject).toBe("[Portfolio] New Mission");
    expect(content.text).toContain("<script>");
    expect(content.html).not.toContain("<script>");
    expect(content.html).toContain("&lt;script&gt;");
    expect(content.html).toContain("<br>next");
    expect(escapeHtml(`&<>"'`)).toBe("&amp;&lt;&gt;&quot;&#39;");
  });

  it("creates a default subject when none is provided", () => {
    expect(
      buildContactEmail({
        name: "Rajat",
        email: "hello@example.com",
        subject: "",
        message: "Hello",
      }).subject,
    ).toBe("[Portfolio] Message from Rajat");
  });
});

describe("createFixedWindowLimiter", () => {
  it("allows a bounded number of attempts and resets after the window", () => {
    const allow = createFixedWindowLimiter(2, 1000);

    expect(allow("visitor", 100)).toBe(true);
    expect(allow("visitor", 200)).toBe(true);
    expect(allow("visitor", 300)).toBe(false);
    expect(allow("other", 300)).toBe(true);
    expect(allow("visitor", 1100)).toBe(true);
  });
});
