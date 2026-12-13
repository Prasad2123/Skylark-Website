import { NextRequest, NextResponse } from "next/server";
import { getCourseBySlug } from "@/data/courses";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { getCourseSyllabusPdf } from "@/lib/syllabus-pdf";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const ip = getClientIp(req);
    const limit = checkRateLimit(ip);
    if (!limit.allowed) {
      return NextResponse.json(
        { ok: false, error: "Too many download requests. Please wait a minute." },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfterSeconds) },
        }
      );
    }

    const { slug } = await context.params;

    // Strict whitelist check against courses.ts prevents path traversal
    const course = getCourseBySlug(slug);
    if (!course) {
      return NextResponse.json(
        { ok: false, error: "Syllabus not found." },
        { status: 404 }
      );
    }

    const pdfBuffer = await getCourseSyllabusPdf(course);

    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${course.syllabusFileName}"`,
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to serve syllabus file." },
      { status: 500 }
    );
  }
}
