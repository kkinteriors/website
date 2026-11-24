-- ==============================================================================
-- KK INTERIORS & DESIGNS — PRODUCTION DATABASE MIGRATION (2026-11-14)
-- File: 20261114_strict_schema_corrections.sql
--
-- SUMMARY OF CORRECTIONS:
-- 1. Updates table defaults for existing databases (projects, services, materials,
--    testimonials, project_videos, packages set is_published DEFAULT false;
--    site_settings sets unverified contact defaults to empty strings).
-- 2. Preserves strict fail-closed public.is_studio_admin() function.
-- 3. Locks public.packages RLS policy so ONLY is_published = true packages are returned.
--    Unpublished packages (Silver, Gold, Platinum) and their features cannot be queried by the public.
-- 4. Safely sets automatically seeded services ('service-1'..'service-4') to is_published = false
--    and clears stock images so generic descriptions/images are NOT published.
-- 5. Safely sets automatically seeded materials ('mat-1'..'mat-6') to is_published = false
--    and clears stock images so unapproved material records remain unpublished drafts.
-- 6. Safely unpublishes packages ('pkg-silver', 'pkg-gold', 'pkg-platinum'), clears descriptions,
--    removes invented features ('pf-silver-1'..'pf-silver-3'), and marks status as awaiting client scope.
-- 7. Cleans unverified placeholders and claims from public.site_settings.
-- 8. Cleans unverified location claims ("South Delhi & Mumbai") and "in preparation" notes from public.studio_info.
-- 9. Removes initial demo portfolio projects ('project-1'..'project-6') while preserving genuine client data.
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. CHANGE EXISTING TABLE DEFAULTS TO DRAFT (is_published = false) & CLEAN CONTACT DEFAULTS
-- ------------------------------------------------------------------------------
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

-- ------------------------------------------------------------------------------
-- 2. STRICT FAIL-CLOSED ADMIN AUTHORIZATION FUNCTION
-- ------------------------------------------------------------------------------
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

COMMENT ON FUNCTION public.is_studio_admin() IS 
  'Strict fail-closed studio administrator check. Grants access ONLY to explicitly active allowlisted users in public.admin_users.';

-- ------------------------------------------------------------------------------
-- 3. STRICT PACKAGE VISIBILITY ENFORCEMENT & SEED CLEANUP
-- Public visitors can ONLY query published packages (is_published = true).
-- Unpublished tiers (Silver, Gold & Platinum) and their features cannot be queried by the public.
-- ------------------------------------------------------------------------------
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.package_features ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can view published packages" ON public.packages;
CREATE POLICY "Public can view published packages"
  ON public.packages
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

DROP POLICY IF EXISTS "Admins can manage packages" ON public.packages;
CREATE POLICY "Admins can manage packages"
  ON public.packages
  FOR ALL
  TO authenticated
  USING (public.is_studio_admin())
  WITH CHECK (public.is_studio_admin());

DROP POLICY IF EXISTS "Public can view published package features" ON public.package_features;
CREATE POLICY "Public can view published package features"
  ON public.package_features
  FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.packages p
      WHERE p.id = package_id AND p.is_published = true
    )
  );

DROP POLICY IF EXISTS "Admins can manage package features" ON public.package_features;
CREATE POLICY "Admins can manage package features"
  ON public.package_features
  FOR ALL
  TO authenticated
  USING (public.is_studio_admin())
  WITH CHECK (public.is_studio_admin());

-- Ensure Silver, Gold & Platinum packages are unpublished drafts with no invented copy
UPDATE public.packages
SET is_published = false,
    description = '',
    status_note = 'Awaiting client scope confirmation.'
WHERE id IN ('pkg-silver', 'pkg-gold', 'pkg-platinum') OR slug IN ('silver', 'gold', 'platinum');

-- Remove invented package inclusions (real features will be configured by studio in Admin Dashboard)
DELETE FROM public.package_features
WHERE id IN ('pf-silver-1', 'pf-silver-2', 'pf-silver-3');

-- ------------------------------------------------------------------------------
-- 4. UNPUBLISH SEEDED SERVICES & CLEAR DEMO IMAGES
-- Generic descriptions and stock photos are kept unpublished as drafts.
-- ------------------------------------------------------------------------------
UPDATE public.services
SET is_published = false,
    image = ''
WHERE id IN ('service-1', 'service-2', 'service-3', 'service-4');

-- ------------------------------------------------------------------------------
-- 5. UNPUBLISH SEEDED MATERIALS & CLEAR DEMO IMAGES
-- Generic descriptions and stock photos are kept unpublished as drafts.
-- ------------------------------------------------------------------------------
UPDATE public.materials
SET is_published = false,
    image = ''
WHERE id IN ('mat-1', 'mat-2', 'mat-3', 'mat-4', 'mat-5', 'mat-6');

-- ------------------------------------------------------------------------------
-- 6. CLEAN UNVERIFIED PLACEHOLDERS FROM SITE SETTINGS
-- Prevents unconfirmed phone, address, and hours from displaying publicly.
-- ------------------------------------------------------------------------------
UPDATE public.site_settings
SET phone = '',
    address = '',
    business_hours = '',
    studio_intro = '',
    whatsapp_enabled = false
WHERE id = 'studio_default';

-- ------------------------------------------------------------------------------
-- 7. CLEAN UNVERIFIED CLAIMS FROM STUDIO INFO
-- Removes unverified "South Delhi & Mumbai" and "in preparation" claims.
-- ------------------------------------------------------------------------------
UPDATE public.studio_info
SET headline = 'Spaces shaped around quiet proportion, daylight, and honest materials.',
    intro_paragraph = '',
    philosophy_text = '',
    approach_text = '',
    commitment_text = '',
    why_choose_us_enabled = false,
    why_choose_us_items = '[]'::jsonb
WHERE id = 'studio_about';

-- ------------------------------------------------------------------------------
-- 8. REMOVE DEMO PORTFOLIO PROJECTS
-- Targets only the initial sample identifiers ('project-1' through 'project-6').
-- Real client-created projects are completely preserved.
-- ------------------------------------------------------------------------------
DELETE FROM public.projects
WHERE id IN ('project-1', 'project-2', 'project-3', 'project-4', 'project-5', 'project-6');
