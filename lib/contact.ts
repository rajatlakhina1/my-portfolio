export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactValidation =
  | { ok: true; value: ContactMessage }
  | { ok: false; error: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readString(record: Record<string, unknown>, key: string): string {
  const value = record[key];
  return typeof value === "string" ? value.trim() : "";
}

export function validateContactPayload(input: unknown): ContactValidation {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, error: "Invalid request body" };
  }

  const record = input as Record<string, unknown>;
  if (readString(record, "website")) {
    return { ok: false, error: "Unable to send message" };
  }

  const value: ContactMessage = {
    name: readString(record, "name"),
    email: readString(record, "email").toLowerCase(),
    subject: readString(record, "subject"),
    message: readString(record, "message"),
  };

  if (!value.name || !value.email || !value.message) {
    return { ok: false, error: "Missing required fields" };
  }
  if (value.name.length > 80) {
    return { ok: false, error: "Name is too long" };
  }
  if (value.email.length > 254 || !EMAIL_PATTERN.test(value.email)) {
    return { ok: false, error: "Invalid email address" };
  }
  if (value.subject.length > 120) {
    return { ok: false, error: "Subject is too long" };
  }
  if (value.message.length > 5000) {
    return { ok: false, error: "Message is too long" };
  }

  return { ok: true, value };
}

export function escapeHtml(value: string): string {
  const entities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };

  return value.replace(
    /[&<>"']/g,
    (character) => entities[character],
  );
}

export function buildContactEmail(message: ContactMessage) {
  const safeName = escapeHtml(message.name);
  const safeEmail = escapeHtml(message.email);
  const safeMessage = escapeHtml(message.message).replace(/\r?\n/g, "<br>");
  const subject = message.subject.replace(/[\r\n]+/g, " ").trim();

  return {
    subject: subject
      ? `[Portfolio] ${subject}`
      : `[Portfolio] Message from ${message.name}`,
    text: `From: ${message.name} <${message.email}>\n\n${message.message}`,
    html: `<p><strong>From:</strong> ${safeName} &lt;${safeEmail}&gt;</p><hr><p>${safeMessage}</p>`,
  };
}

export function createFixedWindowLimiter(limit: number, windowMs: number) {
  const attempts = new Map<string, { count: number; resetAt: number }>();

  return (key: string, now = Date.now()): boolean => {
    const existing = attempts.get(key);
    if (!existing || now >= existing.resetAt) {
      attempts.set(key, { count: 1, resetAt: now + windowMs });
      return true;
    }
    if (existing.count >= limit) return false;
    existing.count += 1;
    return true;
  };
}
