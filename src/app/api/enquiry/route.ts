import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { enquirySchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const limit = checkRateLimit(ip);
    if (!limit.allowed) {
      return NextResponse.json(
        { ok: false, error: "Too many submissions. Please try again in a minute." },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfterSeconds) },
        }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid submission payload." },
        { status: 400 }
      );
    }

    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message ?? "Please check your inputs.",
        },
        { status: 400 }
      );
    }

    // Silent 200 OK on bot honeypot trigger
    if (parsed.data.website_url.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    return NextResponse.json(
      {
        ok: true,
        formType: parsed.data.formType,
        message: "Submission recorded successfully.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to submit request right now." },
      { status: 500 }
    );
  }
}
