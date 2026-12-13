# Skylark Computer Website

Multi-page Next.js App Router website for **Skylark Computer** (Established 2007 · Pradhikaran, Nigdi, Pune).

## Tech Stack

- **Framework**: Next.js 15 (App Router, TypeScript)
- **Styling**: Tailwind CSS (`#0A0F1E` Midnight Obsidian, `#F8FAFC` Porcelain, `#2563EB` Electric Royal Cobalt, `#059669` Emerald Teal)
- **Validation & Security**: Zod input validation, in-memory IP sliding-window rate limiting, honeypot anti-bot checks, and HTTP security headers (`next.config.ts`)
- **Icons & Fonts**: Lucide React, Framer Motion, Google Fonts (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`)

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Customization & Assets Guide

### 1. Brand Logo & Video Assets (`/public/`)
- **Logo**: Drop your institute logo image at `/public/logo.png`. The navbar and footer (`src/components/layout/LogoSlot.tsx`) automatically display `/public/logo.png` and fall back cleanly to the styled brand mark if absent.
- **Intro / Workshop Video**: Place your campus walkthrough video at `/public/intro-demo.mp4` (or update `videoUrl` entries in `src/data/about.ts`).
- **Hiring Partner Logos**: Official SVG logos for TCS, Infosys, Capgemini, Persistent, Cognizant, Wipro, and Accenture live in `/public/logos/`.

### 2. Course Syllabus PDFs (`/public/syllabi/`)
- `/api/syllabus/[slug]` automatically generates a structured syllabus PDF for any course slug defined in `src/data/courses.ts`.
- To serve your own designed PDF brochures instead, drop PDF files named `<course-slug>.pdf` into `/public/syllabi/` — for example:
  - `/public/syllabi/logic-building-with-cpp.pdf`
  - `/public/syllabi/oops-and-enterprise-java.pdf`
  - `/public/syllabi/python-and-bi-analytics-suite.pdf`
  - `/public/syllabi/full-stack-web-development.pdf`
  - `/public/syllabi/frontend-engineering-with-angular.pdf`
  - `/public/syllabi/android-app-development.pdf`
  - `/public/syllabi/database-mastery-with-mysql-cli.pdf`

### 3. Updating Content Data (`src/data/`)
- **Courses & Modules**: Edit `src/data/courses.ts`.
- **Alumni Profiles & Quotes**: Edit `src/data/alumni.ts`.
- **Student Reviews Marquee**: Edit `src/data/reviews.ts`.
- **Trainers & Workshop Videos**: Edit `src/data/about.ts`.
- **Internship Tracks & Workflow**: Edit `src/data/internships.ts`.
- **Campus Address, Phone, Email & Hours**: Edit `src/data/site.ts`.
- **Social Media Links**: Edit `src/data/socialLinks.ts`.

## Security & API Endpoints

- `POST /api/syllabus-lead`: Zod-validated lead capture with HTML sanitization, `website_url` honeypot, and in-memory IP sliding-window rate limiting (`5 req/min`).
- `GET /api/syllabus/[slug]`: Whitelisted against `src/data/courses.ts` slugs to prevent path traversal.
- `POST /api/enquiry`: Unified Zod-validated endpoint for `registration`, `quick-enquiry`, and `alumni-connect` forms with honeypot and rate limiting.
- Security headers (`Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`) configured in `next.config.ts`.
