import { NextRequest, NextResponse } from "next/server";
import {
  buildContactEmail,
  createFixedWindowLimiter,
  validateContactPayload,
} from "@/lib/contact";

export const dynamic = "force-dynamic";
const allowRequest = createFixedWindowLimiter(5, 10 * 60 * 1000);

export async function POST(req: NextRequest) {
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json(
      { error: "Content-Type must be application/json" },
      { status: 415 },
    );
  }

  const contentLength = Number(req.headers.get("content-length") ?? 0);
  if (contentLength > 12_000) {
    return NextResponse.json({ error: "Request too large" }, { status: 413 });
  }

  const clientAddress =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!allowRequest(clientAddress)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": "600" } },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Contact form not configured" }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const payload = validateContactPayload(body);
  if (!payload.ok) {
    return NextResponse.json({ error: payload.error }, { status: 400 });
  }

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);
    const emailContent = buildContactEmail(payload.value);

    await resend.emails.send({
      from:    "Portfolio Contact <onboarding@resend.dev>",
      to:      ["rajat.s.lakhina@gmail.com"],
      replyTo: payload.value.email,
      subject: emailContent.subject,
      text: emailContent.text,
      html: emailContent.html,
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Message delivery failed. Please use the direct email link." },
      { status: 502 },
    );
  }
}
