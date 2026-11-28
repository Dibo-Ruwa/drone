# Diboruwa Drone - Development Handoff

Last updated: 2026-11-28

## Project Status

**Overall stage:** Marketing, early-access, and careers MVP with privacy and terms pages.

The repository currently contains a working Next.js site for Diboruwa Drone Delivery with public marketing, careers, privacy, and terms routes. Contact, early-access, and job-application submissions are stored in MongoDB, with notification emails sent through ZeptoMail.

This repository is the company’s marketing and intake site, not a logistics dispatch or flight-operations platform. It communicates the delivery business, collects inquiries and applications, and stores submissions.

## Current Progress

### Completed

- Next.js 15 App Router application with React 18 and strict TypeScript.
- Responsive site shell with header, footer, skip link, and Poppins typography.
- Home/overview page:
  - Drone-delivery positioning
  - Hero image and optional motion-controlled video
  - Delivery partner/audience cards
  - Delivery need categories
  - Early-access calls to action
- Public routes:
  - `/`
  - `/who-we-serve`
  - `/about`
  - `/contact`
  - `/early-access`
- Careers and application routes:
  - `/careers`
  - `/careers/[slug]`
  - `/careers/[slug]/apply`
- Legal routes:
  - `/privacy`
  - `/terms`
- Shared lead form supporting:
  - Contact submissions
  - Waitlist submissions
  - Client-side feedback
  - Required-field behavior and length limits
- Lead API route at `POST /api/leads`.
- Server-side request validation for form type, required fields, email format, organization type, and field lengths.
- Careers listings, job-detail pages, and job applications with server-side validation.
- Career application form collects country/state and a resume URL; it does not upload or store the resume file. LinkedIn profile is optional.
- MongoDB/Mongoose integration using `MONGO_URI` and optional `DB_NAME`.
- Lead and career-application schemas with timestamps.
- ZeptoMail email notifications for the admin and submitter/applicant after submissions.
- Submission abuse protection on both public APIs: hidden honeypot fields and a MongoDB-backed limit of five valid submissions per IP per route scope in each 15-minute window. IPs are HMAC-hashed; `RATE_LIMIT_SECRET` is optional and defaults to `MONGO_URI`.
- Security response headers in `next.config.ts`, including CSP, HSTS, frame/content-type/referrer/permissions policies. Development CSP allows the directives needed for local Next.js tooling; production omits `unsafe-eval`.
- Career email-template tracing for Vercel deployment.
- Original `/privacy` and `/terms` pages cover the delivery and logistics business, including drone operations, as well as current forms and recruitment. The Privacy Policy is linked from the footer and submission forms.
- Policies identify Diboruwa Home Services and the address provided for legal contact, and use Nigerian law for the Terms of Service.
- Reference review: [Terra Industries' Privacy Notice](https://www.terraindustries.co/privacy-policy), [Zipline's Privacy Policy](https://www.zipline.com/privacy-policy), and [Zipline's Terms of Service](https://www.zipline.com/terms-of-service) informed the topics covered; the wording is original. A public general Terms page for Terra Industries was not located.
- Local media/assets for logo, hero poster/video, and drone illustrations.
- Reduced-motion handling for the hero video.
- Homepage hero video plays inline on mobile when reduced motion is not requested. The mobile hero fills the first view below the header, with compact transparent copy over the lower portion; the landscape video is cropped to fill portrait screens. Reduced-motion users see the poster instead.
- Mobile navigation uses a sticky header with a branded animated menu toggle in place of the desktop links and early-access button. It opens a full-height, single-column menu below the header with large links, legal links, social icons, and an early-access CTA; it closes on selection, Escape, or an outside click.
- The main footer shows social icons below its link columns, and the mobile menu footer includes the same links plus privacy and terms. Profiles are sourced from `diboruwa_stable`.
- The mobile site footer keeps the Explore/Company links, legal links, social icons, and Back to top; the duplicate “For delivery partners” callout remains desktop-only.
- Metadata uses a site-wide title template with page-specific static or role-driven titles.
- Responsive and accessibility QA across ten public routes at 320, 360, 390, 768, 1024, and 1440 CSS pixels:
  - Removed the forced 320px body minimum that caused horizontal scrolling on narrow screens.
  - Made skip-link targets focusable, expanded mobile navigation targets, and improved keyboard focus visibility.
  - Associated the resume hint with its input, limited career-filter announcements to the changing result count, and improved contrast for muted text.
- Production build configuration for standalone Next.js file tracing.

### Partially Implemented

- Submission notifications are implemented, but there is no CRM integration, lead dashboard, or admin/export workflow.
- No fixed data-retention schedule or database storage region has been confirmed; the Privacy Policy does not claim a fixed period or specific region.
- The privacy and terms copy needs review by a qualified Nigerian legal professional before public launch.
- The README describes the project as a standalone foundation and points to `localhost:3001`, although the package scripts do not explicitly set port 3001.

## Technology and Structure

| Area | Implementation |
| --- | --- |
| Framework | Next.js 15.5.29 |
| UI | React 18.2.0 |
| Language | TypeScript 5.1 with strict mode |
| Database | MongoDB with Mongoose 8 |
| Email | ZeptoMail via SMTP |
| Styling | Global CSS in `app/globals.css` |
| Fonts | `@fontsource/poppins` |
| Media | Public assets and Next.js Image/Video |

Key locations:

- `app/page.tsx` - Home page
- `app/who-we-serve/page.tsx` - Target audiences
- `app/about/page.tsx` - Project story and approach
- `app/early-access/page.tsx` - Waitlist page
- `app/contact/page.tsx` - Contact page
- `app/careers/` - Careers, role details, and application pages
- `app/privacy/page.tsx` - Privacy Policy
- `app/terms/page.tsx` - Terms of Service
- `components/legal-page.tsx` - Shared legal-page layout
- `app/api/leads/route.ts` - Lead submission API
- `app/api/careers/apply/route.ts` - Career application API
- `components/lead-form.tsx` - Shared lead form
- `components/career-application-form.tsx` - Career application form
- `lib/mongodb.ts` - MongoDB connection/cache
- `lib/email/` - ZeptoMail email transport and rendering
- `lib/lead-types.ts` - Form types and organization types
- `models/Lead.ts` - Mongoose lead model
- `models/CareerApplication.ts` - Career application model
- `public/` - Images and video assets

## Data Flow

### Contact and early access

1. A visitor submits the contact or waitlist form.
2. `LeadForm` sends the form data to `POST /api/leads`.
3. The API validates the data and stores it in MongoDB collection `drone_delivery_leads`.
4. ZeptoMail sends a notification to the configured team inbox and a confirmation to the submitter.

### Careers

1. An applicant submits the application form to `POST /api/careers/apply`.
2. The API validates the selected role, country/state, contact details, experience, and HTTPS links.
3. The application is stored in MongoDB collection `drone_career_applications`; only the resume URL is stored, not the file.
4. ZeptoMail sends the application details to the hiring inbox and a confirmation to the applicant.

MongoDB and ZeptoMail configuration are required for successful submissions and notifications. `.env.example` documents the required environment variables without credentials. Vercel documents that it overwrites `x-forwarded-for` with the public client IP; the rate limiter depends on this trusted proxy behavior in production.

## Verification Results

Last checked: 2026-11-28

- `yarn tsc --noEmit`: Passed after the security changes.
- Local browser check: `/privacy` returned HTTP 200 with CSP and HSTS headers; browser reload had no console or page errors.
- Honeypot probes to both submission APIs returned the expected HTTP 400 before persistence or email.
- Security hardening and handoff commits are pushed to `Dibo-Ruwa/drone/main` (latest `64f3f68`). The former `Dibo-Ruwa/diboruwa/main` is preserved on `backup-before-drone-replacement-2026-11-28`. Vercel project `rebrand` still needs its Git connection switched to `Dibo-Ruwa/drone`; deployment status has not been verified.
- Latest `npm run build`: Passed after stopping the project development server and clearing stale generated `.next` output; compilation, type validation, and generation of 21 static pages completed.
- Browser QA: No horizontal overflow on ten routes at six viewport widths; every route has one main landmark and one h1, visible images have alt attributes, and visible form controls have labels. Verified keyboard skip navigation, career country selection, resume-hint association, and career result announcements.
- `npm run lint`: Existing script uses `next lint`, which is deprecated and prompted for interactive ESLint setup. No project ESLint configuration was completed; lint validation remains pending.
- Automated tests: No project test files or test script are present.
- Repository: This local worktree originated from `Dibo-Ruwa/drone`; local `main` tracks `origin/main` on `Dibo-Ruwa/drone`. The `diboruwa` remote remains configured for the previous Vercel-connected repository.

## Known Gaps and Risks

1. Add lead review/export/admin capabilities or integrate with a CRM.
2. Verify MongoDB and ZeptoMail configuration in the production environment.
3. Add automated validation tests for `POST /api/leads`.
4. Add component/page tests for form and navigation behavior.
5. Configure ESLint and replace the deprecated `next lint` script.
6. Confirm the data-retention schedule and database/email processing locations.
7. Exercise rate limiting with controlled staging data; confirm the MongoDB TTL index is created and client-IP headers behave as expected on the deployed Vercel environment.
8. Confirm the local and production ports.
9. Obtain Nigerian legal review of the Privacy Policy and Terms of Service before public launch.
10. Verify build while active development servers are stopped.
11. Add production deployment configuration and environment documentation.
12. Switch Vercel project `rebrand` from `Dibo-Ruwa/diboruwa` to `Dibo-Ruwa/drone` and verify the resulting deployment.

## Image Assets

The previously requested hero and supporting images have been added to `public/`, including:

- `about-diboruwa-team.jpg` and `about-ground-delivery.jpg`
- `who-we-serve-hero.jpg`
- `contact-diboruwa.jpg` and `early-access-diboruwa.jpg`
- `audience-healthcare.jpg`, `audience-humanitarian.jpg`, `audience-government.jpg`, and `audience-local-business.jpg`
- `careers-team-hero.png`

No further image request is currently pending.

## Completion Roadmap

### Phase 1 - Stable MVP

- [ ] Stop the development server and confirm a clean production build.
- [ ] Configure ESLint and pass lint.
- [ ] Add API validation tests.
- [x] Verify contact and waitlist submissions against MongoDB.
- [x] Add delivery-focused Privacy Policy and Terms of Service, contact details, and links from forms/footer.
- [ ] Obtain Nigerian legal review and confirm the data-retention schedule.

### Phase 2 - Lead Operations

- [ ] Choose lead follow-up system: dashboard, CRM, or email workflow.
- [x] Add submission notifications.
- [x] Add honeypot and rate-limit protection to public submission APIs.
- [ ] Add lead status and export support.
- [ ] Define data-retention and consent behavior.

### Phase 3 - Product Expansion

- [ ] Validate marketing imagery and service-area details as pilot routes are confirmed.
- [ ] Add drone/platform capability and service-area information.
- [ ] Add route feasibility/coverage discovery.
- [ ] Add partnership and pilot-program workflows.
- [ ] Add real delivery tracking or booking features only after operational scope is confirmed.

### Phase 4 - Launch Readiness

- [ ] Configure production environment variables, including `MONGO_URI`, `DB_NAME`, `ZEPTOMAIL_API_KEY`, `EMAIL_FROM`, and `LEAD_NOTIFICATION_TO`; set `RATE_LIMIT_SECRET` if a separate signing secret is desired.
- [ ] Run end-to-end tests against production-like infrastructure.
- [x] Complete accessibility and mobile QA.
- [ ] Complete SEO and analytics setup.
- [ ] Document deployment and rollback procedures.

## Handoff Usage

Update this document when a feature or milestone is complete, rather than after every prompt:

1. Move completed items from roadmap sections to **Completed**.
2. Update verification results with command, date, and outcome.
3. Record newly discovered blockers and risks.
4. Replace assumptions with confirmed implementation details.
5. Keep secrets out of this file and out of commits.
6. Reference the files changed and the next highest-priority task.
