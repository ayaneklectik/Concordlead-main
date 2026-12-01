const GOOGLE_SHEETS_WEBHOOK_URL = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
const NOTIFICATION_EMAIL = "concordleads2026@gmail.com";
const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const fields = [
  "fullName",
  "companyName",
  "email",
  "phone",
  "website",
  "industry",
  "volume",
  "preferredDate",
  "preferredTime",
  "notes",
] as const;

type DiscoveryCallField = (typeof fields)[number];
type DiscoveryCallSubmission = Record<DiscoveryCallField, string>;

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const rateLimitStore = new Map<string, RateLimitEntry>();

function getClientKey(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  return realIp?.trim() || forwardedFor?.split(",")[0]?.trim() || "unknown";
}

function checkRateLimit(key: string) {
  const now = Date.now();
  const current = rateLimitStore.get(key);

  if (!current || current.resetAt <= now) {
    rateLimitStore.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfter: 0 };
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfter: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  return { allowed: true, retryAfter: 0 };
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

function formatSubmissionEmail(submission: DiscoveryCallSubmission) {
  const labels: Record<DiscoveryCallField, string> = {
    fullName: "Full name",
    companyName: "Company",
    email: "Email",
    phone: "Phone",
    website: "Website",
    industry: "Industry",
    volume: "Current appointment volume",
    preferredDate: "Preferred date",
    preferredTime: "Preferred time",
    notes: "Additional notes",
  };

  const rows = fields
    .map((field) => {
      const value = submission[field] || "Not provided";
      return `<tr><th align="left" style="padding:8px;border:1px solid #E8E0CE">${labels[field]}</th><td style="padding:8px;border:1px solid #E8E0CE">${escapeHtml(value)}</td></tr>`;
    })
    .join("");

  return `<h1>New discovery call request</h1><table style="border-collapse:collapse">${rows}</table>`;
}

async function sendNotificationEmail(submission: DiscoveryCallSubmission) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !from) {
    throw new Error("Email notifications are not configured.");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "User-Agent": "concord-leads-website",
    },
    body: JSON.stringify({
      from,
      to: [NOTIFICATION_EMAIL],
      reply_to: submission.email,
      subject: `New discovery call request from ${submission.fullName}`,
      html: formatSubmissionEmail(submission),
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new Error("Email provider rejected the notification.");
  }
}

function getSubmission(body: unknown): DiscoveryCallSubmission | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return null;
  }

  const input = body as Record<string, unknown>;
  const limits: Record<DiscoveryCallField, number> = {
    fullName: 120,
    companyName: 160,
    email: 254,
    phone: 40,
    website: 2048,
    industry: 80,
    volume: 40,
    preferredDate: 20,
    preferredTime: 40,
    notes: 3000,
  };

  const values = Object.fromEntries(
    fields.map((field) => {
      const value = input[field];
      return [field, typeof value === "string" ? value.trim() : ""];
    })
  ) as DiscoveryCallSubmission;

  if (
    !values.fullName ||
    !values.companyName ||
    !values.phone ||
    !values.industry ||
    !/^\S+@\S+\.\S+$/.test(values.email) ||
    fields.some((field) => values[field].length > limits[field])
  ) {
    return null;
  }

  return values;
}

export async function POST(request: Request) {
  const rateLimit = checkRateLimit(getClientKey(request));

  if (!rateLimit.allowed) {
    return Response.json(
      { error: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfter),
          "Cache-Control": "no-store",
        },
      }
    );
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return Response.json({ error: "Submission is too large." }, { status: 413 });
  }

  let body: unknown;

  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
      return Response.json({ error: "Submission is too large." }, { status: 413 });
    }
    body = JSON.parse(rawBody);
  } catch {
    return Response.json({ error: "Invalid submission." }, { status: 400 });
  }

  const submission = getSubmission(body);

  if (!submission) {
    return Response.json(
      { error: "Please complete all required fields with a valid email address." },
      { status: 400 }
    );
  }

  if (!GOOGLE_SHEETS_WEBHOOK_URL || !process.env.RESEND_API_KEY || !process.env.RESEND_FROM_EMAIL) {
    return Response.json(
      { error: "The submission service is temporarily unavailable." },
      { status: 503 }
    );
  }

  try {
    const [sheetsResponse] = await Promise.all([
      fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...submission,
          submittedAt: new Date().toISOString(),
          source: "concord-leads-website",
        }),
        signal: AbortSignal.timeout(10_000),
      }),
      sendNotificationEmail(submission),
    ]);

    if (!sheetsResponse.ok) {
      throw new Error("Google Sheets rejected the submission.");
    }
  } catch {
    console.error("Discovery call submission failed.");
    return Response.json(
      { error: "We couldn't submit your request. Please try again." },
      { status: 502 }
    );
  }

  return Response.json({ success: true }, { headers: { "Cache-Control": "no-store" } });
}
