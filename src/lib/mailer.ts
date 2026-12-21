import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";
import { siteConfig } from "@/lib/config";

export type EmailAlias = "info" | "sales" | "admin" | "werner" | "hello";

const ALIAS_DEFAULTS: Record<EmailAlias, { email: string; displayName: string; label: string }> = {
  info: {
    email: "info@wecaoffroad.com",
    displayName: "Weca Offroad Centre",
    label: "Website Enquiry",
  },
  sales: {
    email: "sales@wecaoffroad.com",
    displayName: "Weca Offroad Sales",
    label: "Sales",
  },
  admin: {
    email: "admin@wecaoffroad.com",
    displayName: "Weca Offroad Admin",
    label: "Admin",
  },
  werner: {
    email: "werner@wecaoffroad.com",
    displayName: "Werner Schaap | Weca Offroad",
    label: "Workshop",
  },
  hello: {
    email: "hello@wecaoffroad.com",
    displayName: "Weca Offroad Centre",
    label: "Hello",
  },
};

export interface ContactEmailPayload {
  name: string;
  email?: string;
  phone?: string;
  vehicle?: string;
  service?: string;
  subject: string;
  message: string;
  contactMethod: "whatsapp" | "email";
}

export interface SendEmailResult {
  sent: boolean;
  messageId?: string;
  fromAddress: string;
  toAddress: string;
  autoReplySent: boolean;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeader(value: string): string {
  return value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();
}

export function getFromHeader(alias: EmailAlias = "info"): string {
  const envOverrides: Record<EmailAlias, string | undefined> = {
    info: process.env.SMTP_FROM_INFO,
    sales: process.env.SMTP_FROM_SALES,
    admin: process.env.SMTP_FROM_ADMIN,
    werner: process.env.SMTP_FROM_WERNER,
    hello: process.env.SMTP_FROM_HELLO,
  };
  const custom = envOverrides[alias]?.trim();
  if (custom) {
    return sanitizeHeader(custom);
  }
  const profile = ALIAS_DEFAULTS[alias];
  return `"${profile.displayName}" <${profile.email}>`;
}

export function getInfoRecipient(): string {
  const override = process.env.SMTP_TO_EMAIL?.trim();
  if (override) {
    return sanitizeHeader(override);
  }
  // All website queries route to info@wecaoffroad.com (which forwards via Cloudflare Email Routing).
  return siteConfig.contact.email;
}

export function isSmtpConfigured(): boolean {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  return Boolean(user && pass);
}

function createTransporter(): Transporter {
  // Default to Brevo SMTP Relay (TLS on port 587)
  const host = process.env.SMTP_HOST?.trim() || "smtp-relay.brevo.com";
  const secureEnv = process.env.SMTP_SECURE?.trim().toLowerCase();
  const portEnv = process.env.SMTP_PORT?.trim();
  const port = portEnv ? Number.parseInt(portEnv, 10) : secureEnv === "true" ? 465 : 587;
  const secure = secureEnv ? secureEnv === "true" : port === 465;

  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();

  if (!user || !pass) {
    throw new Error("SMTP credentials are not configured (SMTP_USER / SMTP_PASS missing).");
  }

  return nodemailer.createTransport({
    host,
    port: Number.isFinite(port) ? port : 587,
    secure,
    requireTLS: !secure,
    auth: {
      user,
      pass,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
}

function buildAdminEmailHtml(payload: ContactEmailPayload): string {
  const rows: Array<[string, string]> = [
    ["Inbox", siteConfig.contact.email],
    ["Name", payload.name],
    ["Email", payload.email || "Not provided"],
    ["Phone", payload.phone || "Not provided"],
    ["Vehicle", payload.vehicle || "Not provided"],
    ...(payload.service ? [["Service", payload.service] as [string, string]] : []),
    ["Subject", payload.subject],
    ["Preferred Channel", payload.contactMethod === "email" ? "Email" : "WhatsApp"],
  ];

  const rowsHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 12px;border-bottom:1px solid #2A2A2A;color:#A0A0A0;font-size:13px;width:150px;vertical-align:top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:10px 12px;border-bottom:1px solid #2A2A2A;color:#F5F5F5;font-size:14px;vertical-align:top;">
            ${escapeHtml(value)}
          </td>
        </tr>`,
    )
    .join("");

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#0D0D0D;color:#F5F5F5;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background-color:#1A1A1A;border:1px solid #2A2A2A;">
      <tr>
        <td style="padding:20px 24px;background-color:#E67E22;color:#0D0D0D;">
          <h1 style="margin:0;font-size:20px;letter-spacing:0.06em;text-transform:uppercase;">
            New Website Enquiry — ${escapeHtml(siteConfig.name)}
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
            ${rowsHtml}
          </table>
          <div style="margin-top:20px;padding:16px;background-color:#0D0D0D;border-left:3px solid #E67E22;">
            <p style="margin:0 0 8px 0;color:#E67E22;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;">
              Message
            </p>
            <p style="margin:0;color:#F5F5F5;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(payload.message)}</p>
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 24px;border-top:1px solid #2A2A2A;color:#A0A0A0;font-size:12px;">
          Sent from ${escapeHtml(siteConfig.name)} (${escapeHtml(siteConfig.domain)}) · Branded inbox: ${escapeHtml(siteConfig.contact.email)}
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildAdminEmailText(payload: ContactEmailPayload): string {
  return [
    `New Website Enquiry — ${siteConfig.name}`,
    `Inbox: ${siteConfig.contact.email}`,
    `Name: ${payload.name}`,
    `Email: ${payload.email || "Not provided"}`,
    `Phone: ${payload.phone || "Not provided"}`,
    `Vehicle: ${payload.vehicle || "Not provided"}`,
    ...(payload.service ? [`Service: ${payload.service}`] : []),
    `Subject: ${payload.subject}`,
    `Preferred Channel: ${payload.contactMethod}`,
    "",
    "Message:",
    payload.message,
  ].join("\n");
}

function buildAutoReplyHtml(payload: ContactEmailPayload): string {
  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#0D0D0D;color:#F5F5F5;font-family:Arial,Helvetica,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background-color:#1A1A1A;border:1px solid #2A2A2A;">
      <tr>
        <td style="padding:20px 24px;background-color:#E67E22;color:#0D0D0D;">
          <h1 style="margin:0;font-size:20px;letter-spacing:0.06em;text-transform:uppercase;">
            ${escapeHtml(siteConfig.name)}
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px;color:#F5F5F5;font-size:14px;line-height:1.6;">
          <p style="margin-top:0;">Hi ${escapeHtml(payload.name)},</p>
          <p>
            Thanks for contacting <strong>${escapeHtml(siteConfig.name)}</strong> (${escapeHtml(siteConfig.contact.email)}).
            We have received your enquiry regarding <strong>${escapeHtml(payload.subject)}</strong> and will reply within one business day.
          </p>
          <p style="color:#A0A0A0;">
            Need an urgent answer? Call us on ${escapeHtml(siteConfig.contact.phone[0])} or message us on WhatsApp.
          </p>
          <p style="margin-bottom:0;">
            Regards,<br />
            <strong>${escapeHtml(siteConfig.name)}</strong><br />
            <span style="color:#A0A0A0;">${escapeHtml(siteConfig.location.addressFull)}</span>
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export async function sendContactEmail(payload: ContactEmailPayload): Promise<SendEmailResult> {
  // All website enquiries are branded under info@wecaoffroad.com and delivered to info@.
  const fromAddress = getFromHeader("info");
  const toAddress = getInfoRecipient();

  const transporter = createTransporter();

  const safeSubject = sanitizeHeader(payload.subject);
  const safeName = sanitizeHeader(payload.name);
  const safeReplyEmail = payload.email ? sanitizeHeader(payload.email) : undefined;

  const info = await transporter.sendMail({
    from: fromAddress,
    to: toAddress,
    replyTo: safeReplyEmail ? { name: safeName, address: safeReplyEmail } : undefined,
    subject: `[Website Enquiry] ${safeSubject} — ${safeName}`,
    text: buildAdminEmailText(payload),
    html: buildAdminEmailHtml(payload),
  });

  let autoReplySent = false;
  if (process.env.SMTP_SEND_AUTOREPLY === "true" && safeReplyEmail) {
    try {
      await transporter.sendMail({
        from: fromAddress,
        to: safeReplyEmail,
        replyTo: fromAddress,
        subject: `We received your enquiry: ${safeSubject}`,
        text: `Hi ${payload.name},\n\nThanks for contacting ${siteConfig.name} (${siteConfig.contact.email}). We have received your enquiry and will reply within one business day.\n\nRegards,\n${siteConfig.name}`,
        html: buildAutoReplyHtml(payload),
      });
      autoReplySent = true;
    } catch (autoReplyErr) {
      console.warn(
        "[SMTP] Auto-reply failed:",
        autoReplyErr instanceof Error ? autoReplyErr.message : "Unknown error",
      );
    }
  }

  return {
    sent: true,
    messageId: info.messageId,
    fromAddress,
    toAddress,
    autoReplySent,
  };
}
