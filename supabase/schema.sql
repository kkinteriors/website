-- ==============================================================================
-- KK INTERIORS & DESIGNS - COMPLETE SUPABASE DATABASE SCHEMA & MIGRATION
-- ==============================================================================
-- Run this SQL in your Supabase SQL Editor:
-- https://supabase.com/dashboard/project/_/sql/new
-- ==============================================================================

-- 1. Enable Required Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==============================================================================
-- 2. TABLE: admin_users (Authorized Studio Administrators Allowlist)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT DEFAULT 'Studio Owner',
  role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'editor')),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Helper function checking explicit admin allowlist (Strict Fail-Closed Implementation)
CREATE OR REPLACE FUNCTION public.is_studio_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE user_id = auth.uid()
      AND is_active = true
  );
$$;

DROP POLICY IF EXISTS "Admins can view admin allowlist" ON public.admin_users;
CREATE POLICY "Admins can view admin allowlist"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid() OR public.is_studio_admin());

-- ==============================================================================
-- 3. TABLE: enquiries (Customer Enquiries submitted via Contact Form)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  full_name TEXT NOT NULL CHECK (char_length(trim(full_name)) BETWEEN 2 AND 120),
  email TEXT NOT NULL CHECK (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' AND char_length(email) <= 180),
  phone TEXT NOT NULL CHECK (char_length(trim(phone)) BETWEEN 7 AND 25),
  project_type TEXT NOT NULL CHECK (char_length(trim(project_type)) BETWEEN 2 AND 120),
  property_location TEXT NOT NULL CHECK (char_length(trim(property_location)) BETWEEN 2 AND 150),
  approximate_budget TEXT NOT NULL,
  project_timeline TEXT NOT NULL,
  message TEXT NOT NULL CHECK (char_length(trim(message)) BETWEEN 10 AND 4000),
  status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Meeting Scheduled', 'In Progress', 'Completed', 'Not Proceeding')),
  admin_notes TEXT DEFAULT '',
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Server-side anti-spam cooldown trigger (prevents duplicate floods from same email within 60 seconds)
CREATE OR REPLACE FUNCTION public.enforce_enquiry_rate_limit()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM public.enquiries
    WHERE lower(email) = lower(NEW.email)
      AND created_at > (NOW() - INTERVAL '60 seconds')
  ) THEN
    RAISE EXCEPTION 'Please wait at least one minute before submitting another enquiry.'
      USING ERRCODE = 'P0001';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_enquiries_rate_limit ON public.enquiries;
CREATE TRIGGER trg_enquiries_rate_limit
  BEFORE INSERT ON public.enquiries
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_enquiry_rate_limit();

-- Indexes for lightning-fast filtering in Admin
CREATE INDEX IF NOT EXISTS idx_enquiries_status ON public.enquiries (status);
CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON public.enquiries (created_at DESC);

-- ==============================================================================
-- 3. TABLE: projects (Portfolio Projects & Villa Dossiers)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.projects (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Residential' CHECK (category IN ('Residential', 'Living & Dining', 'Penthouse', 'Commercial', 'Bespoke')),
  location TEXT NOT NULL,
  year TEXT NOT NULL,
  completion_date TEXT DEFAULT '',
  area TEXT NOT NULL,
  tagline TEXT DEFAULT '',
  short_overview TEXT DEFAULT '',
  description TEXT NOT NULL,
  concept TEXT DEFAULT '',
  materials TEXT[] DEFAULT '{}',
  key_features TEXT[] DEFAULT '{}',
  hero_image TEXT NOT NULL,
  before_image TEXT DEFAULT '',
  after_image TEXT DEFAULT '',
  video_url TEXT DEFAULT '',
  gallery_images JSONB DEFAULT '[]'::jsonb,
  featured BOOLEAN DEFAULT false,
  is_published BOOLEAN DEFAULT false,
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS short_overview TEXT DEFAULT '';
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS key_features TEXT[] DEFAULT '{}';
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS before_image TEXT DEFAULT '';
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS after_image TEXT DEFAULT '';
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS video_url TEXT DEFAULT '';

CREATE INDEX IF NOT EXISTS idx_projects_display_order ON public.projects (display_order ASC);
CREATE INDEX IF NOT EXISTS idx_projects_is_published ON public.projects (is_published);
CREATE INDEX IF NOT EXISTS idx_projects_slug ON public.projects (slug);

-- ==============================================================================
-- 4. TABLE: services (Studio Architecture & Interior Design Capabilities)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.services (
  id TEXT PRIMARY KEY,
  number TEXT NOT NULL,
  title TEXT NOT NULL,
  tagline TEXT DEFAULT '',
  description TEXT NOT NULL,
  starting_price TEXT DEFAULT '',
  scope_items TEXT[] DEFAULT '{}',
  image TEXT NOT NULL,
  is_published BOOLEAN DEFAULT false,
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS completion_date TEXT DEFAULT '';
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS starting_price TEXT DEFAULT '';

CREATE INDEX IF NOT EXISTS idx_services_display_order ON public.services (display_order ASC);
CREATE INDEX IF NOT EXISTS idx_services_is_published ON public.services (is_published);

-- ==============================================================================
-- 4B. TABLE: site_settings (Editable Business Info, WhatsApp, Socials & SEO)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.site_settings (
  id TEXT PRIMARY KEY DEFAULT 'studio_default',
  business_name TEXT NOT NULL DEFAULT 'KK Interiors & Designs',
  website_url TEXT NOT NULL DEFAULT 'https://kkinterior.co',
  tagline TEXT NOT NULL DEFAULT 'Thoughtfully designed. Beautifully lived.',
  phone TEXT NOT NULL DEFAULT '',
  whatsapp_number TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT 'inquiries@kkinterior.co',
  address TEXT NOT NULL DEFAULT '',
  instagram_url TEXT NOT NULL DEFAULT '',
  pinterest_url TEXT NOT NULL DEFAULT '',
  facebook_url TEXT NOT NULL DEFAULT '',
  youtube_url TEXT NOT NULL DEFAULT '',
  other_social_label TEXT NOT NULL DEFAULT '',
  other_social_url TEXT NOT NULL DEFAULT '',
  seo_title TEXT NOT NULL DEFAULT 'KK Interiors & Designs | Quiet Luxury & Architectural Interiors',
  seo_description TEXT NOT NULL DEFAULT 'KK Interiors & Designs creates thoughtful, bespoke interiors and architectural living spaces grounded in quiet luxury, natural materials, and timeless design.',
  studio_intro TEXT NOT NULL DEFAULT '',
  business_hours TEXT NOT NULL DEFAULT '',
  whatsapp_enabled BOOLEAN NOT NULL DEFAULT false,
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS website_url TEXT NOT NULL DEFAULT 'https://kkinterior.co';
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS facebook_url TEXT NOT NULL DEFAULT '';
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS youtube_url TEXT NOT NULL DEFAULT '';
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS other_social_label TEXT NOT NULL DEFAULT '';
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS other_social_url TEXT NOT NULL DEFAULT '';
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS seo_title TEXT NOT NULL DEFAULT 'KK Interiors & Designs | Quiet Luxury & Architectural Interiors';
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS seo_description TEXT NOT NULL DEFAULT 'KK Interiors & Designs creates thoughtful, bespoke interiors and architectural living spaces grounded in quiet luxury, natural materials, and timeless design.';

-- ==============================================================================
-- 4C. TABLES: testimonials, studio_info, materials, project_videos, packages
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.testimonials (
  id TEXT PRIMARY KEY,
  client_name TEXT NOT NULL CHECK (char_length(trim(client_name)) BETWEEN 2 AND 120),
  location TEXT NOT NULL DEFAULT '',
  review_date TEXT NOT NULL DEFAULT '',
  project_type TEXT NOT NULL DEFAULT 'Residential',
  rating INT NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  review_text TEXT NOT NULL CHECK (char_length(trim(review_text)) BETWEEN 10 AND 3000),
  project_id TEXT REFERENCES public.projects(id) ON DELETE SET NULL,
  client_photo TEXT DEFAULT '',
  photo_permission_granted BOOLEAN NOT NULL DEFAULT false,
  is_sample_template BOOLEAN NOT NULL DEFAULT false,
  is_published BOOLEAN NOT NULL DEFAULT false,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_testimonials_published_order ON public.testimonials (is_published, display_order ASC);
CREATE INDEX IF NOT EXISTS idx_testimonials_project_id ON public.testimonials (project_id);

CREATE TABLE IF NOT EXISTS public.studio_info (
  id TEXT PRIMARY KEY DEFAULT 'studio_about',
  headline TEXT NOT NULL DEFAULT 'Spaces shaped around quiet proportion, daylight, and everyday living.',
  intro_paragraph TEXT NOT NULL DEFAULT 'KK Interiors & Designs is an interior design studio focused on thoughtful residential and commercial environments tailored around how each client lives and works.',
  philosophy_text TEXT NOT NULL DEFAULT 'Our philosophy begins with spatial clarity: balancing natural light, tactile materials, and disciplined joinery so rooms feel restorative rather than over-decorated.',
  approach_text TEXT NOT NULL DEFAULT 'Every project starts with your practical brief, lifestyle routines, and architectural context — translating requirements into clear spatial plans and curated finishes.',
  commitment_text TEXT NOT NULL DEFAULT 'We prioritize honest material selection, purposeful planning, and transparent communication from initial concept discussions to final handover.',
  why_choose_us_enabled BOOLEAN NOT NULL DEFAULT false,
  why_choose_us_items JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.materials (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK (char_length(trim(name)) BETWEEN 2 AND 120),
  category TEXT NOT NULL DEFAULT 'Natural Stone',
  finish TEXT NOT NULL DEFAULT '',
  image TEXT NOT NULL,
  tactile_description TEXT NOT NULL DEFAULT '',
  design_role TEXT NOT NULL DEFAULT '',
  pairing_notes TEXT NOT NULL DEFAULT '',
  is_published BOOLEAN NOT NULL DEFAULT false,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_materials_published_order ON public.materials (is_published, display_order ASC);

CREATE TABLE IF NOT EXISTS public.project_videos (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL CHECK (char_length(trim(title)) BETWEEN 2 AND 160),
  project_id TEXT REFERENCES public.projects(id) ON DELETE SET NULL,
  category TEXT NOT NULL DEFAULT 'Before & After' CHECK (category IN ('Before & After', 'Room Transformation', 'Site Walkthrough', 'Material Showcase')),
  aspect_ratio TEXT NOT NULL DEFAULT '16:9' CHECK (aspect_ratio IN ('16:9', '9:16', '1:1')),
  video_url TEXT NOT NULL,
  thumbnail_url TEXT DEFAULT '',
  caption TEXT DEFAULT '',
  duration_label TEXT DEFAULT '',
  is_published BOOLEAN NOT NULL DEFAULT false,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_project_videos_published_order ON public.project_videos (is_published, display_order ASC);
CREATE INDEX IF NOT EXISTS idx_project_videos_project_id ON public.project_videos (project_id);

CREATE TABLE IF NOT EXISTS public.packages (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL CHECK (char_length(trim(name)) BETWEEN 2 AND 80),
  subtitle TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  price_label TEXT NOT NULL DEFAULT 'Custom Quote Upon Consultation',
  show_price BOOLEAN NOT NULL DEFAULT false,
  status_note TEXT DEFAULT '',
  highlighted BOOLEAN NOT NULL DEFAULT false,
  is_published BOOLEAN NOT NULL DEFAULT false,
  display_order INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.package_features (
  id TEXT PRIMARY KEY,
  package_id TEXT NOT NULL REFERENCES public.packages(id) ON DELETE CASCADE,
  feature_text TEXT NOT NULL CHECK (char_length(trim(feature_text)) BETWEEN 2 AND 240),
  included BOOLEAN NOT NULL DEFAULT true,
  note TEXT DEFAULT '',
  display_order INT NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_packages_published_order ON public.packages (is_published, display_order ASC);
CREATE INDEX IF NOT EXISTS idx_package_features_pkg_order ON public.package_features (package_id, display_order ASC);

-- Explicit ALTER TABLE column default guarantees (applies to existing tables as well)
ALTER TABLE public.projects ALTER COLUMN is_published SET DEFAULT false;
ALTER TABLE public.services ALTER COLUMN is_published SET DEFAULT false;
ALTER TABLE public.materials ALTER COLUMN is_published SET DEFAULT false;
ALTER TABLE public.testimonials ALTER COLUMN is_published SET DEFAULT false;
ALTER TABLE public.project_videos ALTER COLUMN is_published SET DEFAULT false;
ALTER TABLE public.packages ALTER COLUMN is_published SET DEFAULT false;
ALTER TABLE public.site_settings ALTER COLUMN phone SET DEFAULT '';
ALTER TABLE public.site_settings ALTER COLUMN address SET DEFAULT '';
ALTER TABLE public.site_settings ALTER COLUMN studio_intro SET DEFAULT '';
ALTER TABLE public.site_settings ALTER COLUMN business_hours SET DEFAULT '';
ALTER TABLE public.site_settings ALTER COLUMN whatsapp_enabled SET DEFAULT false;

-- ==============================================================================
-- 5. ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- Enable RLS on all tables
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- ------------------------------------------------------------------------------
-- A. enquiries Policies:
--    - Public visitors can ONLY INSERT new enquiries.
--    - Public visitors CANNOT read, update, or delete any customer enquiries.
--    - Authorized studio administrators have full read/write access.
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS "Public can submit enquiries" ON public.enquiries;
CREATE POLICY "Public can submit enquiries"
  ON public.enquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (status = 'New');

DROP POLICY IF EXISTS "Admins can view and manage enquiries" ON public.enquiries;
CREATE POLICY "Admins can view and manage enquiries"
  ON public.enquiries
  FOR ALL
  TO authenticated
  USING (public.is_studio_admin())
  WITH CHECK (public.is_studio_admin());

-- ------------------------------------------------------------------------------
-- B. projects Policies:
--    - Public visitors can ONLY SELECT projects that are published (is_published = true).
--    - Authorized studio administrators can view, insert, update, and delete all projects.
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS "Public can view published projects" ON public.projects;
CREATE POLICY "Public can view published projects"
  ON public.projects
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

DROP POLICY IF EXISTS "Admins can manage projects" ON public.projects;
CREATE POLICY "Admins can manage projects"
  ON public.projects
  FOR ALL
  TO authenticated
  USING (public.is_studio_admin())
  WITH CHECK (public.is_studio_admin());

-- ------------------------------------------------------------------------------
-- C. services Policies:
--    - Public visitors can ONLY SELECT services that are published (is_published = true).
--    - Authorized studio administrators can view, insert, update, and delete all services.
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS "Public can view published services" ON public.services;
CREATE POLICY "Public can view published services"
  ON public.services
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

DROP POLICY IF EXISTS "Admins can manage services" ON public.services;
CREATE POLICY "Admins can manage services"
  ON public.services
  FOR ALL
  TO authenticated
  USING (public.is_studio_admin())
  WITH CHECK (public.is_studio_admin());

-- ------------------------------------------------------------------------------
-- D. site_settings Policies:
--    - Public visitors can read studio contact details & business hours.
--    - Only authorized administrators can update settings.
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS "Public can view site settings" ON public.site_settings;
CREATE POLICY "Public can view site settings"
  ON public.site_settings
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Admins can manage site settings" ON public.site_settings;
CREATE POLICY "Admins can manage site settings"
  ON public.site_settings
  FOR ALL
  TO authenticated
  USING (public.is_studio_admin())
  WITH CHECK (public.is_studio_admin());

-- E. testimonials, studio_info, materials, project_videos, packages Policies
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.studio_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.package_features ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view published testimonials" ON public.testimonials;
CREATE POLICY "Public can view published testimonials"
  ON public.testimonials FOR SELECT TO anon, authenticated
  USING (is_published = true AND is_sample_template = false);

DROP POLICY IF EXISTS "Admins can manage testimonials" ON public.testimonials;
CREATE POLICY "Admins can manage testimonials"
  ON public.testimonials FOR ALL TO authenticated
  USING (public.is_studio_admin()) WITH CHECK (public.is_studio_admin());

DROP POLICY IF EXISTS "Public can view studio info" ON public.studio_info;
CREATE POLICY "Public can view studio info"
  ON public.studio_info FOR SELECT TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Admins can manage studio info" ON public.studio_info;
CREATE POLICY "Admins can manage studio info"
  ON public.studio_info FOR ALL TO authenticated
  USING (public.is_studio_admin()) WITH CHECK (public.is_studio_admin());

DROP POLICY IF EXISTS "Public can view published materials" ON public.materials;
CREATE POLICY "Public can view published materials"
  ON public.materials FOR SELECT TO anon, authenticated
  USING (is_published = true);

DROP POLICY IF EXISTS "Admins can manage materials" ON public.materials;
CREATE POLICY "Admins can manage materials"
  ON public.materials FOR ALL TO authenticated
  USING (public.is_studio_admin()) WITH CHECK (public.is_studio_admin());

DROP POLICY IF EXISTS "Public can view published project videos" ON public.project_videos;
CREATE POLICY "Public can view published project videos"
  ON public.project_videos FOR SELECT TO anon, authenticated
  USING (is_published = true);

DROP POLICY IF EXISTS "Admins can manage project videos" ON public.project_videos;
CREATE POLICY "Admins can manage project videos"
  ON public.project_videos FOR ALL TO authenticated
  USING (public.is_studio_admin()) WITH CHECK (public.is_studio_admin());

-- Public can ONLY view published packages (e.g. Silver); unpublished packages (Gold & Platinum)
-- remain completely hidden from public queries.
DROP POLICY IF EXISTS "Public can view published packages" ON public.packages;
CREATE POLICY "Public can view published packages"
  ON public.packages FOR SELECT TO anon, authenticated
  USING (is_published = true);

DROP POLICY IF EXISTS "Admins can manage packages" ON public.packages;
CREATE POLICY "Admins can manage packages"
  ON public.packages FOR ALL TO authenticated
  USING (public.is_studio_admin()) WITH CHECK (public.is_studio_admin());

DROP POLICY IF EXISTS "Public can view published package features" ON public.package_features;
CREATE POLICY "Public can view published package features"
  ON public.package_features FOR SELECT TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.packages p
      WHERE p.id = package_id AND p.is_published = true
    )
  );

DROP POLICY IF EXISTS "Admins can manage package features" ON public.package_features;
CREATE POLICY "Admins can manage package features"
  ON public.package_features FOR ALL TO authenticated
  USING (public.is_studio_admin()) WITH CHECK (public.is_studio_admin());

-- ==============================================================================
-- 6. STORAGE BUCKET: project-images
-- ==============================================================================
-- Create the public bucket for project photos if it does not already exist
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'project-images',
  'project-images',
  true,
  10485760,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'studio-media',
  'studio-media',
  true,
  52428800,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/webm', 'video/quicktime']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Public can view studio media" ON storage.objects;
CREATE POLICY "Public can view studio media"
  ON storage.objects FOR SELECT TO anon, authenticated
  USING (bucket_id = 'studio-media');

DROP POLICY IF EXISTS "Admins can upload studio media" ON storage.objects;
CREATE POLICY "Admins can upload studio media"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'studio-media' AND public.is_studio_admin());

DROP POLICY IF EXISTS "Admins can update or delete studio media" ON storage.objects;
CREATE POLICY "Admins can update or delete studio media"
  ON storage.objects FOR ALL TO authenticated
  USING (bucket_id = 'studio-media' AND public.is_studio_admin())
  WITH CHECK (bucket_id = 'studio-media' AND public.is_studio_admin());

-- Storage Policies:
-- 1. Anyone can read project photographs
DROP POLICY IF EXISTS "Public can view project images" ON storage.objects;
CREATE POLICY "Public can view project images"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'project-images');

-- 2. Authenticated administrators can upload project photographs
DROP POLICY IF EXISTS "Admins can upload project images" ON storage.objects;
CREATE POLICY "Admins can upload project images"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'project-images' AND public.is_studio_admin());

-- 3. Authenticated administrators can update/delete photographs
DROP POLICY IF EXISTS "Admins can update or delete project images" ON storage.objects;
CREATE POLICY "Admins can update or delete project images"
  ON storage.objects
  FOR ALL
  TO authenticated
  USING (bucket_id = 'project-images' AND public.is_studio_admin())
  WITH CHECK (bucket_id = 'project-images' AND public.is_studio_admin());

-- ==============================================================================
-- 7. INITIAL SEED DATA (Studio Services, Settings, Studio Info, Packages, Materials)
-- Note: Portfolio projects are intentionally NOT seeded automatically.
-- The project portfolio must be populated manually by studio administrators
-- via the authenticated Studio Admin Dashboard (/admin).
-- ==============================================================================

-- Initial Services (Draft records awaiting client approval; NOT published publicly by default)
INSERT INTO public.services (
  id, number, title, tagline, description, scope_items, image, is_published, display_order
) VALUES
(
  'service-1',
  '01',
  'Residential Interiors',
  'Thoughtfully designed homes that reflect the people who live in them.',
  'Full-scope architectural interior design for private residences, villas, and apartments. From structural spatial choreography and custom ceiling plans to bespoke built-ins and curated furnishings, we create homes with an enduring sense of calm.',
  ARRAY[
    'Comprehensive spatial planning & layout optimization',
    'Architectural lighting schemes & electrical detailing',
    'Custom cabinetry, millwork & bespoke storage systems',
    'Material curation, hard surfaces & finishes schedule',
    'Turnkey site supervision & design execution management'
  ],
  '',
  false,
  1
),
(
  'service-2',
  '02',
  'Living & Dining Spaces',
  'Balanced layouts, refined materials, and welcoming environments.',
  'The heart of domestic life. We design cohesive gathering spaces that balance intimate everyday relaxation with graceful entertaining, combining sculptural seating, tactile rugs, and natural stone centrepieces.',
  ARRAY[
    'Ergonomic furniture layouts & circulation design',
    'Statement dining tables & bespoke architectural credenzas',
    'Acoustic balance through tactile textiles & wall treatments',
    'Integrated entertainment & discrete technology housing',
    'Layered ambient, task, and architectural feature lighting'
  ],
  '',
  false,
  2
),
(
  'service-3',
  '03',
  'Bedroom Interiors',
  'Calm, comfortable spaces designed for rest and everyday living.',
  'Private sanctuaries optimized for restorative peace. We employ soft natural textiles, blackout integration, sound-dampening architectural headboards, and soothing ambient lighting schemes that support healthy circadian rhythms.',
  ARRAY[
    'Bespoke architectural headboards & bed frames',
    'Concealed reading lights & nightstand joinery',
    'Dressing alcoves & integrated luggage storage',
    'Motorized & architectural window drapery treatments',
    'Serene palette curation with breathable natural linens'
  ],
  '',
  false,
  3
),
(
  'service-4',
  '04',
  'Bespoke Millwork & Doors',
  'Custom architectural woodwork crafted to fit the architecture of the space.',
  'Signature architectural features designed and fabricated by master artisans. From grand double-leaf entrance doorways with custom carved relief to seamless pocketing partitions and book-matched walnut paneling.',
  ARRAY[
    'Oversized solid wood & pivot double entrance doors',
    'Bespoke architectural acoustic screens & partitions',
    'Walk-in dressing rooms with integrated LED reveals',
    'Solid wood architectural fluting & coffered ceiling details',
    'Bespoke brushed brass hardware & hand-carved pull handles'
  ],
  '',
  false,
  4
)
ON CONFLICT (id) DO NOTHING;
-- Initial Site Settings (Clean starting state; unverified details kept empty until client populates via Admin)
INSERT INTO public.site_settings (
  id, business_name, website_url, tagline, phone, whatsapp_number, email, address, instagram_url, pinterest_url, facebook_url, youtube_url, studio_intro, business_hours, whatsapp_enabled
) VALUES (
  'studio_default',
  'KK Interiors & Designs',
  'https://kkinterior.co',
  'Thoughtfully designed. Beautifully lived.',
  '',
  '',
  'inquiries@kkinterior.co',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  false
)
ON CONFLICT (id) DO NOTHING;
-- Studio Information Seed (Unconfirmed business details kept empty until client sets via Admin)
INSERT INTO public.studio_info (
  id, headline, intro_paragraph, philosophy_text, approach_text, commitment_text, why_choose_us_enabled, why_choose_us_items
) VALUES (
  'studio_about',
  'Spaces shaped around quiet proportion, daylight, and honest materials.',
  '',
  '',
  '',
  '',
  false,
  '[]'::jsonb
)
ON CONFLICT (id) DO NOTHING;
-- Packages Seed: Silver, Gold and Platinum kept UNPUBLISHED pending client approval
-- Package inclusions are NOT invented; features are populated via Admin Dashboard
INSERT INTO public.packages (
  id, slug, name, subtitle, description, price_label, show_price, status_note, highlighted, is_published, display_order
) VALUES
(
  'pkg-silver',
  'silver',
  'Silver',
  '',
  '',
  'Custom Quote Upon Consultation',
  false,
  'Awaiting client scope confirmation.',
  false,
  false,
  1
),
(
  'pkg-gold',
  'gold',
  'Gold',
  '',
  '',
  'Custom Quote Upon Consultation',
  false,
  'Awaiting client scope confirmation.',
  false,
  false,
  2
),
(
  'pkg-platinum',
  'platinum',
  'Platinum',
  '',
  '',
  'Custom Quote Upon Consultation',
  false,
  'Awaiting client scope confirmation.',
  false,
  false,
  3
)
ON CONFLICT (id) DO NOTHING;
-- Initial Materials Library (Draft records awaiting client approval; NOT published publicly by default)
INSERT INTO public.materials (
  id, name, category, finish, image, tactile_description, design_role, pairing_notes, is_published, display_order
) VALUES
(
  'mat-1',
  'Natural White Oak',
  'Timber & Joinery',
  'Wire-brushed, Ultra-matte organic oil',
  '',
  'A silky, warm, open-grain surface with gentle micro-grooves that catch grazing light.',
  'Provides organic balance to stone floors, anchoring wall paneling, dining tables, and built-in architectural millwork.',
  'Harmonises effortlessly with Roman travertine and unbleached Belgian linen.',
  false,
  1
),
(
  'mat-2',
  'Roman Travertine',
  'Natural Stone',
  'Vein-cut, Honed, Unfilled organic pores',
  '',
  'Cool, substantial, with naturally pitted striations formed by geothermal mineral waters.',
  'Anchors low-profile plinth tables, cantilevered fireplace surrounds, and monolithic kitchen islands.',
  'Best contrasted with dark espresso stained oak and brushed brass accents.',
  false,
  2
),
(
  'mat-3',
  'Belgian Oatmeal Linen',
  'Textiles',
  'Heavyweight loose-slub weave, pre-washed',
  '',
  'Rich, soft, breathable texture with natural slub irregularities that soften sharp architectural lines.',
  'Used for custom upholstery, sculptural modular sofas, and ceiling-height sheer drapery.',
  'Softens acoustic resonance in rooms with microcement floors and double-height ceilings.',
  false,
  3
),
(
  'mat-4',
  'Textured Lime Plaster',
  'Surface Finish',
  'Hand-troweled matte mineral plaster',
  '',
  'Chalky, velvety, and naturally variegated, creating subtle tone shifts as daylight moves.',
  'Replaces flat synthetic drywall paint, giving rooms an ancient, breathable, sculptured sanctuary feeling.',
  'Forms the continuous ivory envelope connecting open living and dining corridors.',
  false,
  4
),
(
  'mat-5',
  'Antique Brushed Brass',
  'Metals & Hardware',
  'Living hand-rubbed wax, low satin luster',
  '',
  'Dense, smooth, with fine linear brush grain that slowly patinas with touch over decades.',
  'Subtle architectural hardware, door handles, light fixture canopies, and fine cabinet inlay pins.',
  'Applied with restraint as the singular metallic accent in deep espresso timber details.',
  false,
  5
),
(
  'mat-6',
  'Fluted Smoked Walnut',
  'Timber & Joinery',
  'Quarter-sawn, Deep espresso stain',
  '',
  'Rhythmic, vertical architectural fluting with deep shadow recesses and velvety dark grain.',
  'Focal partitions, hidden bar credenzas, and sound-absorbing bedroom headboard backdrops.',
  'Creates dramatic depth against warm ivory walls and warm 2700K indirect perimeter lighting.',
  false,
  6
)
ON CONFLICT (id) DO NOTHING;

-- ==============================================================================
-- 7B. SAFE EXPLICIT UPDATES FOR KNOWN PREVIOUS SEED RECORDS (Existing Databases)
-- ==============================================================================
-- If this schema is executed on an existing database, ON CONFLICT DO NOTHING leaves
-- previously inserted sample rows unchanged. The following targeted statements
-- ensure known seed records are brought into unapproved/draft compliance without
-- touching genuine client-created data:

-- 1. Ensure known seeded services remain unpublished drafts with cleared demo images
UPDATE public.services
SET is_published = false,
    image = ''
WHERE id IN ('service-1', 'service-2', 'service-3', 'service-4');

-- 2. Ensure known seeded materials remain unpublished drafts with cleared demo images
UPDATE public.materials
SET is_published = false,
    image = ''
WHERE id IN ('mat-1', 'mat-2', 'mat-3', 'mat-4', 'mat-5', 'mat-6');

-- 3. Ensure known seeded packages remain unpublished drafts with no invented descriptions
UPDATE public.packages
SET is_published = false,
    description = '',
    status_note = 'Awaiting client scope confirmation.'
WHERE id IN ('pkg-silver', 'pkg-gold', 'pkg-platinum') OR slug IN ('silver', 'gold', 'platinum');

-- 4. Delete invented package features (real scope defined in Admin Dashboard)
DELETE FROM public.package_features
WHERE id IN ('pf-silver-1', 'pf-silver-2', 'pf-silver-3');

-- 5. Delete initial sample projects ('project-1' through 'project-6')
DELETE FROM public.projects
WHERE id IN ('project-1', 'project-2', 'project-3', 'project-4', 'project-5', 'project-6');

-- 6. Clean unverified placeholders & location claims from default site settings
UPDATE public.site_settings
SET phone = '',
    address = '',
    business_hours = '',
    studio_intro = '',
    whatsapp_enabled = false
WHERE id = 'studio_default';

-- 7. Clean unverified claims from studio information
UPDATE public.studio_info
SET headline = 'Spaces shaped around quiet proportion, daylight, and honest materials.',
    intro_paragraph = '',
    philosophy_text = '',
    approach_text = '',
    commitment_text = '',
    why_choose_us_enabled = false,
    why_choose_us_items = '[]'::jsonb
WHERE id = 'studio_about';

-- ==============================================================================
-- 8. HOW TO CREATE YOUR FIRST STUDIO ADMIN USER
-- ==============================================================================
-- 1. In Supabase Dashboard -> Authentication -> Providers -> Email:
--    Turn OFF "Confirm email" / disable public signups under Authentication -> Settings
--    ("Allow new users to sign up" = OFF) so only invited/created studio owners have accounts.
-- 2. Go to Authentication -> Users -> Click "Add user" -> "Create user".
-- 3. Enter your studio owner email (e.g., owner@kkinterior.co) and strong password,
--    check "Auto Confirm User", and click "Create user".
-- 4. Lock admin permissions strictly to your owner UUID by running:
--    INSERT INTO public.admin_users (user_id, email, full_name, role)
--    SELECT id, email, 'Studio Principal', 'admin'
--    FROM auth.users WHERE email = 'owner@kkinterior.co'
--    ON CONFLICT (user_id) DO NOTHING;
-- ==============================================================================
