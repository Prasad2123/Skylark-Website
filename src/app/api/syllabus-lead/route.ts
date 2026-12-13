import { NextRequest, NextResponse } from "next/server";
import { getCourseBySlug } from "@/data/courses";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { syllabusLeadSchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const limit = checkRateLimit(ip);
    if (!limit.allowed) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please try again shortly." },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfterSeconds) },
        }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = syllabusLeadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message ?? "Invalid form fields.",
        },
        { status: 400 }
      );
    }

    // Silent success on bot honeypot hit
    if (parsed.data.website_url.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const course = getCourseBySlug(parsed.data.courseSlug);
    if (!course) {
      return NextResponse.json(
        { ok: false, error: "Requested course was not found." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        downloadUrl: `/api/syllabus/${encodeURIComponent(course.slug)}`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process request right now." },
      { status: 500 }
    );
  }
}
