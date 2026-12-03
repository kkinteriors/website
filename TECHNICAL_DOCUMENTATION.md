# KK Interiors & Designs — Technical Documentation

## 1. System Architecture & Technology Stack

- **Official Production Domain:** `https://kkinterior.co`
- **Frontend Framework:** React 19 + TypeScript (`~6.0`) + Vite (`^8.3`)
- **Styling:** Tailwind CSS (`^3.4`) with editorial typography (`Cormorant Garamond`, `Manrope`, `JetBrains Mono`)
- **Icons:** `lucide-react` + inline vector brand icons (`src/components/SocialIcons.tsx`)
- **Routing Strategy:** History API SPA routing (`window.location.pathname` + `popstate`) supporting:
  - `/` — Public site with cinematic video opening and final-frame hero (`CinematicIntro.tsx`, `HeroSection.tsx`)
  - `/projects/:slug` — Direct shareable project monograph route with dynamic SEO metadata
  - `/privacy-policy` & `/terms-and-conditions` — Legal pages
  - `/admin` — Protected Studio Administration Dashboard (`noindex, nofollow`)
- **Backend / Database / Storage / Auth:** Supabase (PostgreSQL, Row Level Security, Supabase Auth, `project-images` & `studio-media` Storage buckets) with offline `localStorage` + custom DOM sync event fallback when `.env` is absent.

---

## 2. Folder Structure & Modules

```text
├── public/
│   ├── assets/             # Portfolio images, opening film, and final-frame hero image
│   ├── robots.txt          # Allow /, Disallow /admin, Sitemap https://kkinterior.co/sitemap.xml
│   └── sitemap.xml         # Canonical URLs on https://kkinterior.co
├── src/
│   ├── admin/
│   │   ├── AdminEnquiries.tsx    # Pipeline filtering, Call/WhatsApp/Email actions, private notes
│   │   ├── AdminLayout.tsx       # Responsive admin shell & tab router
│   │   ├── AdminLogin.tsx        # Email/password auth & password recovery
│   │   ├── AdminOverview.tsx     # Studio KPIs & quick actions
│   │   ├── AdminPackages.tsx     # Silver/Gold/Platinum tiers, deliverables, draft/publish
│   │   ├── AdminProjects.tsx     # Projects CRUD, gallery, before/after, video, AI-assist copy
│   │   ├── AdminServices.tsx     # Services CRUD + optional startingPrice + ordering
│   │   ├── AdminSettings.tsx     # Contact, WhatsApp, Socials, kkinterior.co domain & SEO
│   │   ├── AdminStudio.tsx       # About Studio, Why Choose Us toggle, Materials CRUD
│   │   ├── AdminTestimonials.tsx # Client Reviews CRUD, project link, photo permission guard
│   │   └── AdminVideos.tsx       # Transition reels & walkthrough videos CRUD
│   ├── components/
│   │   ├── ContactSection.tsx    # Anti-spam enquiry form (honeypot, dwell check, cooldown)
│   │   ├── CinematicIntro.tsx    # Opening film, sound toggle, skip, and reduced-motion behavior
│   │   ├── FeaturedProjects.tsx  # Interactive project atlas
│   │   ├── Footer.tsx            # Studio coordinates, dynamic social links, legal routes
│   │   ├── HeroSection.tsx       # Landing hero using the opening film's final frame
│   │   ├── HomeFeaturedProjects.tsx # Featured commissions immediately below the hero
│   │   ├── LegalPage.tsx         # Privacy Policy & Terms view
│   │   ├── MaterialsSection.tsx  # Dynamic What We Use material tray + specimen dossier
│   │   ├── Navigation.tsx        # Sticky top nav & mobile drawer (About Studio..Contact)
│   │   ├── PackagesSection.tsx   # 3-column Silver/Gold/Platinum comparison section
│   │   ├── ProcessSection.tsx    # 5-stage architectural workflow
│   │   ├── ProjectAtlas.tsx      # Searchable map-style project explorer and filters
│   │   ├── ProjectDetailsModal.tsx # Before/After, key features, lightbox, video, reviews
│   │   ├── ScrollRevealRoot.tsx  # Viewport-triggered section reveals
│   │   ├── ServicesSection.tsx   # Disciplines showcase + startingPrice support
│   │   ├── SocialIcons.tsx       # Vector SVG brand icons & URL collector
│   │   ├── StudioStory.tsx       # Dynamic About Studio, Approach, Why Choose Us & Socials
│   │   ├── TestimonialsSection.tsx # Published genuine reviews grid / clean coming-soon state
│   │   ├── VideosSection.tsx     # Lazy-thumb aspect-aware video showcase & modal player
│   │   └── WhatsAppButton.tsx    # Floating WhatsApp CTA
│   ├── lib/supabase.ts           # Singleton Supabase client & env validation
│   ├── services/
│   │   ├── aiDescriptionService.ts # Honest optional VITE_AI_DESCRIPTION_ENDPOINT integration
│   │   ├── authService.ts        # Supabase Auth & allowlist session verification
│   │   ├── enquiriesService.ts   # Enquiry submission & admin pipeline CRUD
│   │   ├── materialsService.ts   # Materials CRUD
│   │   ├── mediaUploadHelper.ts  # Supabase Storage uploader (`project-images` / `studio-media`)
│   │   ├── packagesService.ts    # Packages & package_features CRUD
│   │   ├── projectsService.ts    # Projects CRUD (extended columns)
│   │   ├── servicesService.ts    # Services CRUD (`startingPrice`)
│   │   ├── settingsService.ts    # Settings CRUD (`kkinterior.co`, extended social & SEO)
│   │   ├── studioInfoService.ts  # Studio About & Why Choose Us CRUD
│   │   ├── testimonialsService.ts# Testimonials CRUD (draft/sample guard)
│   │   └── videosService.ts      # Project transition videos CRUD
│   └── types/index.ts            # Shared TypeScript interfaces
├── supabase/
│   ├── schema.sql                # Full idempotent database schema, RLS, buckets & seeds
│   └── migrations/
│       └── 20261112_client_requirements_upgrade.sql # Additive non-destructive upgrade SQL
```

---

## 3. Database & Storage Architecture

### Core & Upgrade Tables (PostgreSQL + RLS)
All tables enforce RLS with public read scoped strictly to published records (`anon` / `authenticated`) and write operations restricted to `public.is_studio_admin()`:
- `public.admin_users`, `public.enquiries` (60s anti-spam rate trigger & `CHECK` constraints)
- `public.projects` (extended with `short_overview`, `key_features`, `before_image`, `after_image`, `video_url`)
- `public.services` (extended with `starting_price`)
- `public.site_settings` (extended with `website_url`, `facebook_url`, `youtube_url`, `other_social_label`, `other_social_url`, `seo_title`, `seo_description`)
- `public.testimonials` (`project_id` FK -> `projects(id) ON DELETE SET NULL`; public RLS requires `is_published = true AND is_sample_template = false`)
- `public.studio_info` (`studio_about` single-row editorial copy & `why_choose_us_enabled` + JSONB pillars)
- `public.materials` (`What We Use` swatches & descriptions)
- `public.project_videos` (`project_id` FK, `aspect_ratio` check `16:9` / `9:16` / `1:1`)
- `public.packages` & `public.package_features` (`package_id` FK `ON DELETE CASCADE`; Silver seeded with initial confirmed inclusions only; Gold & Platinum seeded unpublished & marked *"Package details to be announced."*)

### Storage Buckets
- `project-images`: Portfolio photography (public read, admin write).
- `studio-media`: Videos (`video/mp4`, `video/webm`, `video/quicktime`) and material/review imagery (50MB file limit, MIME whitelist, admin-only upload/delete).

---

## 4. Environment Variables

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key-here
VITE_SITE_URL=https://kkinterior.co
VITE_AI_DESCRIPTION_ENDPOINT=
```

Never place `SUPABASE_SERVICE_ROLE_KEY`, database passwords, or LLM secret API keys inside `VITE_*` variables. If AI description generation is desired in production, deploy a server-side Supabase Edge Function behind authentication and point `VITE_AI_DESCRIPTION_ENDPOINT` to it.

---

## 5. Applying Database Upgrades Safely on Existing Environments

For an existing Supabase database, run `supabase/migrations/20261112_client_requirements_upgrade.sql` inside the Supabase SQL Editor. All statements use `CREATE TABLE IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN IF NOT EXISTS`, and `ON CONFLICT DO NOTHING` so existing studio records and customer enquiries are preserved intact.
