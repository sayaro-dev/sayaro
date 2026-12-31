// Longest text accepted for each field; anything not listed is ignored
const LIMITS = { name: 100, company: 150, email: 200, phone: 40, category: 100, details: 5000, page: 200 };
const REQUIRED = ["name", "email", "details"] as const;

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
// shortcut: counted per server process, move to a shared store if the site ever runs on several servers
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  for (const [key, times] of recent) {
    if (now - times[times.length - 1] > WINDOW_MS) recent.delete(key);
  }
  const times = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...times, now]);
  return false;
}

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  // Other websites cannot send JSON here without a CORS check, which this route never passes
  if (!request.headers.get("content-type")?.startsWith("application/json")) return fail("Expected JSON", 415);

  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Expected JSON", 400);
  const input = body as Record<string, unknown>;

  // A field people never see: only bots fill it in, and they are told it worked
  if (input.website) return Response.json({ ok: true });

  const enquiry: Record<string, string> = {};
  for (const [field, limit] of Object.entries(LIMITS)) {
    const value = typeof input[field] === "string" ? input[field].trim() : "";
    if (value.length > limit) return fail(`Please shorten the ${field} field.`, 400);
    enquiry[field] = value;
  }
  if (REQUIRED.some((field) => !enquiry[field])) return fail("Please fill in your name, email and requirement.", 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) return fail("Please check your email address.", 400);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return fail("You have sent several enquiries already. Please try again in a few minutes.", 429);

  try {
    const url = process.env.GOOGLE_SHEET_URL?.trim();
    const secret = process.env.GOOGLE_SHEET_SECRET?.trim();
    if (!url || !secret) throw new Error("GOOGLE_SHEET_URL or GOOGLE_SHEET_SECRET is not set");

    const res = await fetch(url, {
      method: "POST",
      body: JSON.stringify({ ...enquiry, secret }),
      signal: AbortSignal.timeout(20_000),
    });
    // Apps Script answers 200 even when the script fails, so only its own "ok" counts
    const result = await res.json().catch(() => null);
    if (result?.ok !== true) throw new Error(`Google Sheet said: ${result?.error ?? res.status}`);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Enquiry not saved:", error);
    return fail("We could not send your enquiry.", 502);
  }
}
