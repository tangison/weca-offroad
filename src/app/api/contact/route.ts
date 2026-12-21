import { NextResponse } from "next/server";
import { z } from "zod";
import { siteConfig } from "@/lib/config";
import { isSmtpConfigured, sendContactEmail } from "@/lib/mailer";

/**
 * POST /api/contact
 *
 * Accepts contact form submissions and delivers them via:
 *   1. SMTP email (via Nodemailer, branded and routed to info@wecaoffroad.com)
 *   2. WhatsApp redirect link (returns a pre-filled wa.me URL)
 *
 * Inbox & spam protection:
 *   - Honeypot field `website` must be empty.
 *   - Bot timing guard (`formLoadedAt` must be >= 1.2s before submission when provided).
 *   - Link-spam guard (blocks messages stuffed with excessive URLs).
 *   - Per-IP rate limit: 5 requests per minute.
 *   - Zod schema validation on every field.
 */

const MIN_HUMAN_SUBMIT_MS = 1200;
const MAX_URLS_IN_MESSAGE = 3;

const ContactSchema = z
  .object({
    name: z.string().min(2).max(100),
    email: z.string().email().max(200).optional().or(z.literal("")),
    phone: z.string().max(50).optional().or(z.literal("")),
    subject: z.string().min(2).max(200),
    message: z.string().min(10).max(5000),
    vehicle: z.string().max(200).optional().or(z.literal("")),
    service: z.string().max(200).optional().or(z.literal("")),
    contactMethod: z.enum(["whatsapp", "email"]).optional().default("whatsapp"),
    consent: z.boolean().refine((v) => v === true, {
      message: "You must agree to be contacted.",
    }),
    // Honeypot - must be empty for legitimate submissions.
    website: z.string().max(0).optional().or(z.literal("")),
    // Optional client form-mount timestamp to detect instant bot submissions.
    formLoadedAt: z.number().int().positive().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.contactMethod === "email" && (!data.email || !data.email.trim())) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["email"],
        message: "Email is required for email contact",
      });
    }

    if (data.formLoadedAt !== undefined) {
      const elapsed = Date.now() - data.formLoadedAt;
      if (elapsed >= 0 && elapsed < MIN_HUMAN_SUBMIT_MS) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["message"],
          message: "Please take a moment before submitting.",
        });
      }
    }

    const urlMatches = data.message.match(/https?:\/\/|www\./gi);
    if (urlMatches && urlMatches.length > MAX_URLS_IN_MESSAGE) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["message"],
        message: "Too many links in message.",
      });
    }
  });

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;

const MAX_RATE_BUCKETS = 10_000;

type RateBucket = { count: number; firstAt: number };
const rateBuckets = new Map<string, RateBucket>();

function pruneRateBuckets(now: number): void {
  for (const [key, bucket] of rateBuckets) {
    if (now - bucket.firstAt > RATE_LIMIT_WINDOW_MS) {
      rateBuckets.delete(key);
    }
  }
  while (rateBuckets.size >= MAX_RATE_BUCKETS) {
    const oldestKey = rateBuckets.keys().next().value;
    if (!oldestKey) break;
    rateBuckets.delete(oldestKey);
  }
}

function rateLimit(ip: string): { ok: boolean; retryAfter: number } {
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || now - bucket.firstAt > RATE_LIMIT_WINDOW_MS) {
    if (rateBuckets.size >= MAX_RATE_BUCKETS) {
      pruneRateBuckets(now);
    }
    rateBuckets.set(ip, { count: 1, firstAt: now });
    return { ok: true, retryAfter: 0 };
  }
  if (bucket.count >= RATE_LIMIT_MAX) {
    return {
      ok: false,
      retryAfter: Math.ceil((RATE_LIMIT_WINDOW_MS - (now - bucket.firstAt)) / 1000),
    };
  }
  bucket.count += 1;
  return { ok: true, retryAfter: 0 };
}

function getClientIp(request: Request): string {
  const headers = request.headers;
  const xff = headers.get("x-vercel-forwarded-for") || headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return headers.get("x-real-ip") || "unknown";
}

function buildWhatsAppUrl(data: {
  name: string;
  email?: string;
  phone?: string;
  vehicle?: string;
  service?: string;
  subject: string;
  message: string;
}): string {
  const lines = [
    `*New enquiry from ${siteConfig.name} website*`,
    "",
    `*Name:* ${data.name}`,
  ];
  if (data.email) lines.push(`*Email:* ${data.email}`);
  if (data.phone) lines.push(`*Phone:* ${data.phone}`);
  if (data.vehicle) lines.push(`*Vehicle:* ${data.vehicle}`);
  if (data.service) lines.push(`*Service:* ${data.service}`);
  lines.push(`*Subject:* ${data.subject}`);
  lines.push("");
  lines.push(data.message);

  const encoded = encodeURIComponent(lines.join("\n"));
  const whatsappDigits = siteConfig.contact.whatsapp.replace(/[^\d]/g, "");
  return `https://wa.me/${whatsappDigits}?text=${encoded}`;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = rateLimit(ip);
  if (!limit.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many requests. Try again in ${limit.retryAfter} seconds.`,
        retryAfter: limit.retryAfter,
      },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store",
          "Retry-After": String(limit.retryAfter),
        },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body" },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  const parsed = ContactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed",
        issues: parsed.error.issues.map((i) => ({
          path: i.path.join("."),
          message: i.message,
        })),
      },
      { status: 422, headers: { "Cache-Control": "no-store" } },
    );
  }

  const data = parsed.data;
  const whatsappUrl = buildWhatsAppUrl(data);

  if (data.contactMethod === "email") {
    if (!isSmtpConfigured()) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email delivery is not configured yet (SMTP_USER / SMTP_PASS missing). Please use WhatsApp or call us directly.",
          whatsappUrl,
        },
        { status: 503, headers: { "Cache-Control": "no-store" } },
      );
    }

    try {
      const result = await sendContactEmail({
        name: data.name,
        email: data.email || undefined,
        phone: data.phone || undefined,
        vehicle: data.vehicle || undefined,
        service: data.service || undefined,
        subject: data.subject,
        message: data.message,
        contactMethod: "email",
      });

      return NextResponse.json(
        {
          ok: true,
          method: "email",
          emailSent: result.sent,
          autoReplySent: result.autoReplySent,
          message: "Your enquiry has been sent to our info desk.",
        },
        {
          headers: {
            "Cache-Control": "no-store",
          },
        },
      );
    } catch (err) {
      console.error(
        "[SMTP] Failed to send contact email:",
        err instanceof Error ? err.message : "Unknown error",
      );
      return NextResponse.json(
        {
          ok: false,
          error:
            "Failed to send email via SMTP. Please try again or reach us directly on WhatsApp.",
          whatsappUrl,
        },
        { status: 502, headers: { "Cache-Control": "no-store" } },
      );
    }
  }

  // WhatsApp submission (optionally notify info@ via SMTP if enabled)
  let emailSent = false;
  if (process.env.SMTP_NOTIFY_ON_WHATSAPP === "true" && isSmtpConfigured()) {
    try {
      await sendContactEmail({
        name: data.name,
        email: data.email || undefined,
        phone: data.phone || undefined,
        vehicle: data.vehicle || undefined,
        service: data.service || undefined,
        subject: data.subject,
        message: data.message,
        contactMethod: "whatsapp",
      });
      emailSent = true;
    } catch (err) {
      console.warn(
        "[SMTP] Optional WhatsApp copy failed:",
        err instanceof Error ? err.message : "Unknown error",
      );
    }
  }

  return NextResponse.json(
    {
      ok: true,
      method: "whatsapp",
      whatsappUrl,
      emailSent,
      message: "Click the link to send your enquiry via WhatsApp.",
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}

export async function GET() {
  return NextResponse.json(
    {
      endpoint: "/api/contact",
      method: "POST",
      smtpConfigured: isSmtpConfigured(),
      schema: {
        name: "string (required, 2-100 chars)",
        email: "string (required for email contactMethod, optional otherwise)",
        phone: "string (optional)",
        subject: "string (required, 2-200 chars)",
        message: "string (required, 10-5000 chars)",
        vehicle: "string (optional)",
        service: "string (optional)",
        contactMethod: "enum: whatsapp | email (optional, default: whatsapp)",
        consent: "boolean (required, must be true)",
        website: "string (honeypot, must be empty)",
      },
      rateLimit: `${RATE_LIMIT_MAX} requests per IP per ${RATE_LIMIT_WINDOW_MS / 1000}s`,
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
