import fs from "node:fs/promises";
import path from "node:path";
import { Course } from "@/data/courses";
import { SITE_INFO } from "@/data/site";

function escapePdfText(text: string): string {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function buildMinimalPdfBuffer(lines: string[]): Buffer {
  const commands: string[] = ["BT", "/F1 11 Tf", "50 760 Td", "15 TL"];

  lines.forEach((line, index) => {
    const safe = escapePdfText(line);
    if (index === 0) {
      commands.push(`/F2 16 Tf (${safe}) Tj /F1 11 Tf`);
    } else if (line.startsWith("MODULE ") || line.startsWith("INCLUDED ")) {
      commands.push(`T* /F2 11 Tf (${safe}) Tj /F1 10 Tf`);
    } else {
      commands.push(`T* (${safe}) Tj`);
    }
  });
  commands.push("ET");

  const streamContent = commands.join("\n");
  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >> endobj",
    `4 0 obj << /Length ${Buffer.byteLength(streamContent, "utf8")} >> stream\n${streamContent}\nendstream endobj`,
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
    "6 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += `${obj}\n`;
  }

  const xrefOffset = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return Buffer.from(pdf, "utf8");
}

/**
 * Serves a custom PDF dropped into /public/syllabi/<slug>.pdf if present,
 * otherwise generates a clean structured syllabus PDF buffer for the whitelisted course.
 */
export async function getCourseSyllabusPdf(course: Course): Promise<Buffer> {
  const syllabiDir = path.resolve(process.cwd(), "public", "syllabi");
  const candidatePath = path.resolve(syllabiDir, `${course.slug}.pdf`);

  if (candidatePath.startsWith(`${syllabiDir}${path.sep}`)) {
    try {
      const fileBuffer = await fs.readFile(candidatePath);
      return fileBuffer;
    } catch {
      // Custom static PDF not uploaded yet; fall back to clean generated syllabus PDF
    }
  }

  const lines: string[] = [
    `${SITE_INFO.name} - Official Course Syllabus`,
    `Program: ${course.title}`,
    `Domain: ${course.domain} | Highlights: ${course.shortHighlight}`,
    `Duration: ${course.duration} | Mode: ${course.mode}`,
    "------------------------------------------------------------",
    "",
  ];

  course.modules.forEach((mod, idx) => {
    lines.push(`MODULE ${idx + 1}: ${mod.title}`);
    mod.topics.forEach((topic) => {
      lines.push(`  - ${topic}`);
    });
    lines.push("");
  });

  lines.push("INCLUDED IN EVERY PROGRAM:");
  lines.push("  - Communication, Aptitude & Technical Interview Preparation");
  lines.push("  - Domain Internship with Verified Completion Certificate");
  lines.push(`  - Projects: ${course.handsOnProjects}`);
  lines.push("");
  lines.push(`Campus: ${SITE_INFO.address}`);
  lines.push(`Phone: ${SITE_INFO.phone} | Email: ${SITE_INFO.email}`);

  return buildMinimalPdfBuffer(lines);
}
