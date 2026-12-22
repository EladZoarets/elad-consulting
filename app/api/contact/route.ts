import { NextRequest, NextResponse } from "next/server";
import { getSite } from "@/lib/site-copy";
import type { Locale } from "@/lib/i18n";

// Booking mail is sent with Resend over HTTPS so this route can run on Vercel.
// The previous path shelled out to the `gog` CLI and, on failure, wrote JSON under
// ./submissions. Vercel has neither that binary nor a writable deployment filesystem,
// so those calls threw and the route returned 500.
//
// Required env: RESEND_API_KEY. Until it is set, this route returns 500 and does not
// report the inquiry as sent.
// Optional: CONTACT_TO_EMAIL (default eladzoarets@gmail.com; bare address, no display
// name, and it must be the Resend account email until a domain is verified),
// CONTACT_FROM_EMAIL (default "Elad Consulting <onboarding@resend.dev>").

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_TO = "eladzoarets@gmail.com";
const DEFAULT_FROM = "Elad Consulting <onboarding@resend.dev>";

const rateLimit = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000;
const RATE_LIMIT_MAX = 3;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimit.get(ip);
  if (!record || now > record.resetTime) {
    rateLimit.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return false;
  }
  record.count++;
  return record.count > RATE_LIMIT_MAX;
}

function serverError() {
  return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
}

function configured(name: string, fallback: string): string {
  const value = process.env[name]?.trim();
  return value ? value : fallback;
}

function replyToAddress(email: unknown): string | undefined {
  if (typeof email !== "string") return undefined;
  const trimmed = email.trim();
  if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(trimmed)) return undefined;
  return trimmed;
}

function singleLine(value: unknown): string {
  return String(value ?? "")
    .replace(/[\r\n\t\f\v]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function sendViaResend(subject: string, text: string, replyTo: string | undefined): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }

  const payload: Record<string, unknown> = {
    from: configured("CONTACT_FROM_EMAIL", DEFAULT_FROM),
    to: [configured("CONTACT_TO_EMAIL", DEFAULT_TO)],
    subject,
    text,
  };
  if (replyTo) payload.reply_to = replyTo;

  const response = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });

  const raw = await response.text();
  if (!response.ok) {
    throw new Error(`Resend error ${response.status}: ${raw.slice(0, 300)}`);
  }

  let parsed: { id?: unknown };
  try {
    parsed = JSON.parse(raw) as { id?: unknown };
  } catch {
    throw new Error("Resend returned a non-JSON body");
  }
  if (typeof parsed.id !== "string" || parsed.id.length === 0) {
    throw new Error("Resend response did not include an email id");
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const locale: Locale = body.locale === "en" ? "en" : "he";
    const messages = getSite(locale).contact.fieldErrors;
    const clip = (value: unknown, max = 200) => singleLine(value).slice(0, max);
    const name = clip(body.name);
    const org = clip(body.org);
    const email = clip(body.email);
    const interest = clip(body.interest);
    const service = clip(body.service);
    const message = String(body.message ?? "")
      .replace(/\r\n/g, "\n")
      .trim()
      .slice(0, 5000);

    const errors: { name?: string; email?: string } = {};
    if (!name) errors.name = messages.name;
    if (!replyToAddress(email)) errors.email = messages.email;
    if (errors.name || errors.email) {
      return NextResponse.json({ ok: false, errors }, { status: 400 });
    }

    const labels = getSite(locale).contact;
    const conditional: string[] = [];
    if (service === "talk") {
      conditional.push(`${labels.talk.event}: ${clip(body.event)}`);
      conditional.push(`${labels.talk.size}: ${clip(body.audienceSize)}`);
      conditional.push(`${labels.talk.date}: ${clip(body.date)}`);
    } else if (service === "workshop") {
      conditional.push(`${labels.workshop.size}: ${clip(body.groupSize)}`);
      conditional.push(`${labels.workshop.timing}: ${clip(body.timing)}`);
    } else if (service === "advisory") {
      conditional.push(`${labels.advisory.role}: ${clip(body.role)}`);
      conditional.push(`${labels.advisory.question}: ${clip(body.question, 2000)}`);
    } else if (service === "program") {
      conditional.push(`${labels.program.size}: ${clip(body.teamSize)}`);
      conditional.push(`${labels.program.process}: ${clip(body.process, 2000)}`);
    }

    const sourceParts: string[] = [];
    for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const) {
      const value = clip(body[key]);
      if (value) sourceParts.push(`${key}=${value}`);
    }
    const referrer = clip(body.referrer);
    if (referrer) sourceParts.push(`referrer=${referrer}`);
    const channel = clip(body.channel);
    if (channel) sourceParts.push(`channel=${channel}`);
    const sourceLine = sourceParts.length === 0 ? "מקור: ישיר" : `מקור: ${sourceParts.join(", ")}`;

    const subject = `Booking: ${name}`;
    const lines = [
      `New booking request from elad-consulting.com`,
      ``,
      `Language: ${locale}`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Organization: ${org}`,
      `Interest: ${interest}`,
      ``,
      `Message:`,
      message,
      ``,
      ...conditional,
      sourceLine,
    ];

    const emailBody = lines.join("\n");

    try {
      await sendViaResend(subject, emailBody, replyToAddress(email));
    } catch (error) {
      console.error("Contact email failed:", error);
      return serverError();
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact API error:", error);
    return serverError();
  }
}
