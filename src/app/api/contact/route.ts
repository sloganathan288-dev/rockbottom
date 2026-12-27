/**
 * POST /api/contact — project enquiry handler.
 *
 * Current behaviour:
 *  1. Validates the payload.
 *  2. Logs the enquiry (visible in Vercel function logs).
 *  3. Forwards to CONTACT_WEBHOOK_URL if configured (works with Zapier,
 *     Make, Supabase Edge Function, or any webhook receiver).
 *
 * TODO(pending): once an email service (e.g. Resend) or Supabase project
 * is available, store / deliver enquiries directly from here.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactPayload = {
  name: string;
  email: string;
  whatsapp?: string;
  company?: string;
  service: string;
  budget?: string;
  message: string;
  website?: string; // honeypot
};

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  const raw = (body ?? {}) as Record<string, unknown>;
  const str = (key: string) =>
    typeof raw[key] === "string" ? (raw[key] as string).trim() : "";

  const payload: ContactPayload = {
    name: str("name"),
    email: str("email"),
    whatsapp: str("whatsapp"),
    company: str("company"),
    service: str("service"),
    budget: str("budget"),
    message: str("message"),
    website: str("website"),
  };

  // Honeypot: real users never fill this hidden field.
  if (payload.website) {
    return Response.json({ ok: true });
  }

  const errors: string[] = [];
  if (payload.name.length < 2) errors.push("Please enter your name.");
  if (!EMAIL_RE.test(payload.email))
    errors.push("Please enter a valid email address.");
  if (!payload.service) errors.push("Please select a service.");
  if (payload.message.length < 10)
    errors.push("Please describe your project (at least 10 characters).");

  if (errors.length > 0) {
    return Response.json(
      { ok: false, error: errors.join(" ") },
      { status: 400 },
    );
  }

  const enquiry = {
    ...payload,
    receivedAt: new Date().toISOString(),
  };

  // Temporary delivery path: server logs (visible on Vercel).
  console.log("[contact] New project enquiry:", JSON.stringify(enquiry));

  // Optional forwarding — set CONTACT_WEBHOOK_URL in environment.
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enquiry),
      });
    } catch (err) {
      console.error("[contact] Webhook delivery failed:", err);
    }
  }

  return Response.json({
    ok: true,
    message: "Thanks! Your enquiry has been received.",
  });
}
