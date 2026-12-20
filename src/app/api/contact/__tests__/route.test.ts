import { describe, it, expect, vi, beforeEach } from "vitest";
import { POST, GET } from "@/app/api/contact/route";
import nodemailer from "nodemailer";

const { mockSendMail } = vi.hoisted(() => ({
  mockSendMail: vi.fn().mockResolvedValue({ messageId: "<test-id@wecaoffroad.com>" }),
}));

vi.mock("nodemailer", () => ({
  default: {
    createTransport: vi.fn(() => ({ sendMail: mockSendMail })),
  },
}));

describe("GET /api/contact", () => {
  it("returns endpoint documentation without exposing inbox addresses", async () => {
    const res = await GET();
    const body = await res.json();
    expect(body.endpoint).toBe("/api/contact");
    expect(body.method).toBe("POST");
    expect(body.departments).toBeUndefined();
    expect(body.schema).toBeDefined();
    expect(body.schema.name).toBeDefined();
    expect(body.schema.message).toBeDefined();
  });
});

describe("POST /api/contact", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;
    delete process.env.SMTP_TO_EMAIL;
    delete process.env.SMTP_SEND_AUTOREPLY;
    delete process.env.SMTP_NOTIFY_ON_WHATSAPP;
  });

  it("rejects invalid JSON", async () => {
    const req = new Request("https://example.com/api/contact", {
      method: "POST",
      body: "not json",
      headers: { "Content-Type": "application/json" },
    });
    vi.spyOn(req, "json").mockRejectedValueOnce(new Error("Invalid JSON"));
    const res = await POST(req);
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.ok).toBe(false);
  });

  it("rejects missing required fields", async () => {
    const req = new Request("https://example.com/api/contact", {
      method: "POST",
      body: JSON.stringify({ name: "A" }),
      headers: { "Content-Type": "application/json" },
    });
    const res = await POST(req);
    expect(res.status).toBe(422);
    const body = await res.json();
    expect(body.ok).toBe(false);
    expect(body.issues).toBeDefined();
    expect(body.issues.length).toBeGreaterThan(0);
  });

  it("rejects a too-short message", async () => {
    const req = new Request("https://example.com/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: "Test User",
        subject: "Subject",
        message: "short",
      }),
      headers: { "Content-Type": "application/json" },
    });
    const res = await POST(req);
    expect(res.status).toBe(422);
    const body = await res.json();
    expect(body.ok).toBe(false);
  });

  it("accepts a valid submission and returns a WhatsApp URL", async () => {
    const req = new Request("https://example.com/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: "Werner Schaap",
        email: "customer@example.com",
        phone: "+264 85 269 1942",
        subject: "Rooftop tent installation",
        message: "I would like to enquire about installing a Tentco rooftop tent on my Land Cruiser 79.",
        vehicle: "Land Cruiser 79",
        service: "Rooftop Tent Installation",
        consent: true,
        website: "",
      }),
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.10",
      },
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.whatsappUrl).toMatch(/^https:\/\/wa\.me\/\d+/);
    expect(body.whatsappUrl).toContain("text=");
  });

  it("accepts a submission without optional fields", async () => {
    const req = new Request("https://example.com/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: "Test User",
        subject: "General enquiry",
        message: "I would like more information about your products and services please.",
        consent: true,
        website: "",
      }),
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.20",
      },
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.whatsappUrl).toMatch(/^https:\/\/wa\.me\/\d+/);
  });

  it("requires email when contactMethod is email", async () => {
    const req = new Request("https://example.com/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: "Test User",
        subject: "Product Inquiry",
        message: "Looking for a Tough Dog suspension kit for a 2022 Hilux.",
        contactMethod: "email",
        consent: true,
        website: "",
      }),
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.21",
      },
    });
    const res = await POST(req);
    expect(res.status).toBe(422);
    const body = await res.json();
    expect(body.ok).toBe(false);
    expect(body.issues.some((i: { path: string }) => i.path === "email")).toBe(true);
  });

  it("returns 503 with WhatsApp fallback when SMTP is not configured", async () => {
    const req = new Request("https://example.com/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: "Test User",
        email: "customer@example.com",
        subject: "Product Inquiry",
        message: "Looking for a Tough Dog suspension kit for a 2022 Hilux.",
        contactMethod: "email",
        consent: true,
        website: "",
      }),
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.22",
      },
    });
    const res = await POST(req);
    expect(res.status).toBe(503);
    const body = await res.json();
    expect(body.ok).toBe(false);
    expect(body.whatsappUrl).toMatch(/^https:\/\/wa\.me\/\d+/);
  });

  it("routes all website SMTP queries to info@wecaoffroad.com via Brevo SMTP defaults", async () => {
    process.env.SMTP_USER = "123456@smtp-brevo.com";
    process.env.SMTP_PASS = "test-brevo-smtp-key";

    const req = new Request("https://example.com/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: "Test Customer",
        email: "customer@example.com",
        phone: "+264 81 000 0000",
        vehicle: "Toyota Hilux 2022",
        subject: "Product Inquiry",
        message: "Please quote me on a Wildog front bumper and Runva winch.",
        contactMethod: "email",
        consent: true,
        website: "",
        formLoadedAt: Date.now() - 5000,
      }),
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.23",
      },
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.emailSent).toBe(true);
    expect(nodemailer.createTransport).toHaveBeenCalledWith(
      expect.objectContaining({
        host: "smtp-relay.brevo.com",
        port: 587,
        secure: false,
        requireTLS: true,
      }),
    );
    expect(mockSendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        from: '"Weca Offroad Centre" <info@wecaoffroad.com>',
        to: "info@wecaoffroad.com",
        replyTo: { name: "Test Customer", address: "customer@example.com" },
      }),
    );
  });

  it("rejects instant bot submissions via formLoadedAt timing check", async () => {
    const req = new Request("https://example.com/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: "Bot User",
        email: "bot@example.com",
        subject: "General Question",
        message: "Automated bot submission test message with enough length.",
        contactMethod: "email",
        consent: true,
        website: "",
        formLoadedAt: Date.now() - 100,
      }),
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.24",
      },
    });
    const res = await POST(req);
    expect(res.status).toBe(422);
    const body = await res.json();
    expect(body.ok).toBe(false);
  });

  it("rejects link-spam messages", async () => {
    const req = new Request("https://example.com/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: "Spammer",
        email: "spam@example.com",
        subject: "General Question",
        message: "Check https://a.com https://b.com https://c.com https://d.com right now!",
        contactMethod: "email",
        consent: true,
        website: "",
      }),
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.25",
      },
    });
    const res = await POST(req);
    expect(res.status).toBe(422);
    const body = await res.json();
    expect(body.ok).toBe(false);
  });

  it("rejects submission without consent", async () => {
    const req = new Request("https://example.com/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: "Test User",
        subject: "General enquiry",
        message: "I would like more information about your products and services please.",
        consent: false,
        website: "",
      }),
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.30",
      },
    });
    const res = await POST(req);
    expect(res.status).toBe(422);
    const body = await res.json();
    expect(body.ok).toBe(false);
    expect(body.issues).toBeDefined();
  });

  it("rejects submission with honeypot filled (bot)", async () => {
    const req = new Request("https://example.com/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: "Spam Bot",
        subject: "Buy my product",
        message: "This is a spam message that is long enough to pass length validation.",
        consent: true,
        website: "http://spam.example.com",
      }),
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.40",
      },
    });
    const res = await POST(req);
    expect(res.status).toBe(422);
    const body = await res.json();
    expect(body.ok).toBe(false);
  });

  it("rate-limits after 5 requests per minute from same IP", async () => {
    const validBody = JSON.stringify({
      name: "Test User",
      subject: "General enquiry",
      message: "I would like more information about your products and services please.",
      consent: true,
      website: "",
    });
    for (let i = 0; i < 5; i++) {
      const req = new Request("https://example.com/api/contact", {
        method: "POST",
        body: validBody,
        headers: {
          "Content-Type": "application/json",
          "x-forwarded-for": "203.0.113.99",
        },
      });
      const res = await POST(req);
      expect(res.status).toBe(200);
    }
    const req = new Request("https://example.com/api/contact", {
      method: "POST",
      body: validBody,
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "203.0.113.99",
      },
    });
    const res = await POST(req);
    expect(res.status).toBe(429);
    const body = await res.json();
    expect(body.ok).toBe(false);
    expect(body.retryAfter).toBeGreaterThan(0);
  });
});
