-- ==============================================================================
-- KK INTERIORS & DESIGNS — ADDITIVE MIGRATION (2026-11-12)
-- Safe, idempotent upgrade preserving all existing data and adding:
--   - Extended project columns (short_overview, key_features, before_image, after_image, video_url)
--   - Extended service columns (starting_price)
--   - Extended site_settings columns (website_url, facebook_url, youtube_url, other_social_*, seo_*)
--   - testimonials table (with FK to projects ON DELETE SET NULL)
--   - studio_info table (About Us, Philosophy, Approach, Commitment, Why Choose Us toggle)
--   - materials table (Dynamic Material Library / What We Use)
--   - project_videos table (Before/after, room transitions, walkthroughs)
--   - packages & package_features tables (FK ON DELETE CASCADE)
--   - Strict RLS policies using public.is_studio_admin()
-- ==============================================================================

-- 1. Extend existing tables safely without dropping anything
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS short_overview TEXT DEFAULT '';
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS key_features TEXT[] DEFAULT '{}';
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS before_image TEXT DEFAULT '';
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS after_image TEXT DEFAULT '';
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS video_url TEXT DEFAULT '';

ALTER TABLE public.services ADD COLUMN IF NOT EXISTS starting_price TEXT DEFAULT '';

ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS website_url TEXT NOT NULL DEFAULT 'https://kkinterior.co';
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS facebook_url TEXT NOT NULL DEFAULT '';
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS youtube_url TEXT NOT NULL DEFAULT '';
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS other_social_label TEXT NOT NULL DEFAULT '';
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS other_social_url TEXT NOT NULL DEFAULT '';
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS seo_title TEXT NOT NULL DEFAULT 'KK Interiors & Designs | Quiet Luxury & Architectural Interiors';
ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS seo_description TEXT NOT NULL DEFAULT 'KK Interiors & Designs creates thoughtful, bespoke interiors and architectural living spaces grounded in quiet luxury, natural materials, and timeless design.';

-- 2. TABLE: testimonials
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

-- 3. TABLE: studio_info (About Studio + Why Choose Us)
CREATE TABLE IF NOT EXISTS public.studio_info (
  id TEXT PRIMARY KEY DEFAULT 'studio_about',
  headline TEXT NOT NULL DEFAULT 'Designing spaces grounded in clarity, proportion, and honest materials.',
  intro_paragraph TEXT NOT NULL DEFAULT 'KK Interiors & Designs is an interior design practice dedicated to creating calm, functional, and enduring living and working environments.',
  philosophy_text TEXT NOT NULL DEFAULT 'Every project begins by understanding how a space will be lived in every day — light paths, circulation, tactile surfaces, and long-term comfort.',
  approach_text TEXT NOT NULL DEFAULT 'We collaborate closely with homeowners and business owners from initial spatial planning through material specification and site execution.',
  commitment_text TEXT NOT NULL DEFAULT 'Thoughtful spaces built without visual noise, crafted around genuine client requirements and balanced proportions.',
  why_choose_us_enabled BOOLEAN NOT NULL DEFAULT false,
  why_choose_us_items JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. TABLE: materials (Dynamic Material Library)
CREATE TABLE IF NOT EXISTS public.materials (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK (char_length(trim(name)) BETWEEN 2 AND 120),
  category TEXT NOT NULL DEFAULT 'Natural Stone',
  finish TEXT NOT NULL DEFAULT '',
  image TEXT NOT NULL,
  tactile_description TEXT NOT NULL DEFAULT '',
  design_role TEXT NOT NULL DEFAULT '',
  pairing_notes TEXT NOT NULL DEFAULT '',
  is_published BOOLEAN NOT NULL DEFAULT true,
  display_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_materials_published_order ON public.materials (is_published, display_order ASC);

-- 5. TABLE: project_videos (Before/After Transitions & Room Walkthroughs)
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

-- 6. TABLES: packages & package_features (Silver / Gold / Platinum)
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

-- 7. ROW LEVEL SECURITY (RLS) FOR NEW TABLES
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.studio_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.package_features ENABLE ROW LEVEL SECURITY;

-- testimonials RLS (Public sees ONLY published & non-sample; admins see/edit all)
DROP POLICY IF EXISTS "Public can view published testimonials" ON public.testimonials;
CREATE POLICY "Public can view published testimonials"
  ON public.testimonials FOR SELECT TO anon, authenticated
  USING (is_published = true AND is_sample_template = false);

DROP POLICY IF EXISTS "Admins can manage testimonials" ON public.testimonials;
CREATE POLICY "Admins can manage testimonials"
  ON public.testimonials FOR ALL TO authenticated
  USING (public.is_studio_admin()) WITH CHECK (public.is_studio_admin());

-- studio_info RLS
DROP POLICY IF EXISTS "Public can view studio info" ON public.studio_info;
CREATE POLICY "Public can view studio info"
  ON public.studio_info FOR SELECT TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Admins can manage studio info" ON public.studio_info;
CREATE POLICY "Admins can manage studio info"
  ON public.studio_info FOR ALL TO authenticated
  USING (public.is_studio_admin()) WITH CHECK (public.is_studio_admin());

-- materials RLS
DROP POLICY IF EXISTS "Public can view published materials" ON public.materials;
CREATE POLICY "Public can view published materials"
  ON public.materials FOR SELECT TO anon, authenticated
  USING (is_published = true);

DROP POLICY IF EXISTS "Admins can manage materials" ON public.materials;
CREATE POLICY "Admins can manage materials"
  ON public.materials FOR ALL TO authenticated
  USING (public.is_studio_admin()) WITH CHECK (public.is_studio_admin());

-- project_videos RLS
DROP POLICY IF EXISTS "Public can view published project videos" ON public.project_videos;
CREATE POLICY "Public can view published project videos"
  ON public.project_videos FOR SELECT TO anon, authenticated
  USING (is_published = true);

DROP POLICY IF EXISTS "Admins can manage project videos" ON public.project_videos;
CREATE POLICY "Admins can manage project videos"
  ON public.project_videos FOR ALL TO authenticated
  USING (public.is_studio_admin()) WITH CHECK (public.is_studio_admin());

-- packages & package_features RLS
-- Public can read tier headers (Silver / Gold / Platinum) for awaiting-confirmation placeholders;
-- package_features remain restricted to tiers with is_published = true.
DROP POLICY IF EXISTS "Public can view published packages" ON public.packages;
CREATE POLICY "Public can view published packages"
  ON public.packages FOR SELECT TO anon, authenticated
  USING (true);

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

-- 8. STORAGE MEDIA BUCKET FOR VIDEOS / BEFORE-AFTER / CLIENT MEDIA + BUCKET SECURITY LIMITS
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

-- 9. SAFE INITIAL SEEDS (ON CONFLICT DO NOTHING so existing production edits are preserved)
INSERT INTO public.studio_info (
  id, headline, intro_paragraph, philosophy_text, approach_text, commitment_text, why_choose_us_enabled, why_choose_us_items
) VALUES (
  'studio_about',
  'Spaces shaped around quiet proportion, daylight, and everyday living.',
  'KK Interiors & Designs is an interior design studio focused on thoughtful residential and commercial environments tailored around how each client lives and works.',
  'Our philosophy begins with spatial clarity: balancing natural light, tactile materials, and disciplined joinery so rooms feel restorative rather than over-decorated.',
  'Every project starts with your practical brief, lifestyle routines, and architectural context — translating requirements into clear spatial plans and curated finishes.',
  'We prioritize honest material selection, purposeful planning, and transparent communication from initial concept discussions to final handover.',
  false,
  '[
    {"id":"why-1","title":"Client-Led Spatial Planning","description":"Layouts tailored specifically to your daily habits, storage needs, and long-term flexibility."},
    {"id":"why-2","title":"Disciplined Material Curation","description":"Enduring timber, natural stone, plaster, and textiles selected for tactile longevity."},
    {"id":"why-3","title":"Clear Design Documentation","description":"Structured design stages and clear communication through every milestone."}
  ]'::jsonb
)
ON CONFLICT (id) DO NOTHING;

-- Initial Packages: Silver confirmed initial inclusions ONLY; Gold & Platinum unpublished & marked "Package details to be announced."
INSERT INTO public.packages (
  id, slug, name, subtitle, description, price_label, show_price, status_note, highlighted, is_published, display_order
) VALUES
(
  'pkg-silver',
  'silver',
  'Silver',
  'Foundational Design Direction',
  'Ideal for clients seeking clear initial spatial direction and foundational layout planning.',
  'Custom Quote Upon Consultation',
  false,
  'Initial confirmed inclusions',
  false,
  true,
  1
),
(
  'pkg-gold',
  'gold',
  'Gold',
  'Awaiting Confirmation',
  'Package details to be announced.',
  'Custom Quote Upon Consultation',
  false,
  'Package details to be announced.',
  true,
  false,
  2
),
(
  'pkg-platinum',
  'platinum',
  'Platinum',
  'Awaiting Confirmation',
  'Package details to be announced.',
  'Custom Quote Upon Consultation',
  false,
  'Package details to be announced.',
  false,
  false,
  3
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.package_features (id, package_id, feature_text, included, note, display_order) VALUES
('pf-silver-1', 'pkg-silver', 'Concept design', true, '', 1),
('pf-silver-2', 'pkg-silver', 'Space / area planning', true, '', 2),
('pf-silver-3', 'pkg-silver', 'Basic layout', true, '', 3)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.materials (
  id, name, category, finish, image, tactile_description, design_role, pairing_notes, is_published, display_order
) VALUES
(
  'mat-1',
  'Natural White Oak',
  'Timber & Joinery',
  'Wire-brushed, Ultra-matte organic oil',
  'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=900&q=80',
  'A silky, warm, open-grain surface with gentle micro-grooves that catch grazing light.',
  'Provides organic balance to stone floors, anchoring wall paneling, dining tables, and built-in architectural millwork.',
  'Harmonises effortlessly with Roman travertine and unbleached Belgian linen.',
  true,
  1
),
(
  'mat-2',
  'Roman Travertine',
  'Natural Stone',
  'Vein-cut, Honed, Unfilled organic pores',
  'https://images.unsplash.com/photo-1598880940371-c756e015fea1?auto=format&fit=crop&w=900&q=80',
  'Cool, substantial, with naturally pitted striations formed by geothermal mineral waters.',
  'Anchors low-profile plinth tables, cantilevered fireplace surrounds, and monolithic kitchen islands.',
  'Best contrasted with dark espresso stained oak and brushed brass accents.',
  true,
  2
),
(
  'mat-3',
  'Belgian Oatmeal Linen',
  'Textiles',
  'Heavyweight loose-slub weave, pre-washed',
  'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=80',
  'Rich, soft, breathable texture with natural slub irregularities that soften sharp architectural lines.',
  'Used for custom upholstery, sculptural modular sofas, and ceiling-height sheer drapery.',
  'Softens acoustic resonance in rooms with microcement floors and double-height ceilings.',
  true,
  3
),
(
  'mat-4',
  'Textured Lime Plaster',
  'Surface Finish',
  'Hand-troweled matte mineral plaster',
  'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=900&q=80',
  'Chalky, velvety, and naturally variegated, creating subtle tone shifts as daylight moves.',
  'Replaces flat synthetic drywall paint, giving rooms an ancient, breathable, sculptured sanctuary feeling.',
  'Forms the continuous ivory envelope connecting open living and dining corridors.',
  true,
  4
),
(
  'mat-5',
  'Antique Brushed Brass',
  'Metals & Hardware',
  'Living hand-rubbed wax, low satin luster',
  'https://images.unsplash.com/photo-1533158307587-828f0a76ef46?auto=format&fit=crop&w=900&q=80',
  'Dense, smooth, with fine linear brush grain that slowly patinas with touch over decades.',
  'Subtle architectural hardware, door handles, light fixture canopies, and fine cabinet inlay pins.',
  'Applied with restraint as the singular metallic accent in deep espresso timber details.',
  true,
  5
),
(
  'mat-6',
  'Fluted Smoked Walnut',
  'Timber & Joinery',
  'Quarter-sawn, Deep espresso stain',
  'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
  'Rhythmic, vertical architectural fluting with deep shadow recesses and velvety dark grain.',
  'Focal partitions, hidden bar credenzas, and sound-absorbing bedroom headboard backdrops.',
  'Creates dramatic depth against warm ivory walls and warm 2700K indirect perimeter lighting.',
  true,
  6
)
ON CONFLICT (id) DO NOTHING;

-- Seed default studio website_url to kkinterior.co if still unset
UPDATE public.site_settings
SET website_url = 'https://kkinterior.co'
WHERE id = 'studio_default' AND (website_url IS NULL OR website_url = '');
