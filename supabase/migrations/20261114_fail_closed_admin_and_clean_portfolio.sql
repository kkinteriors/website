-- ==============================================================================
-- KK INTERIORS & DESIGNS — DATABASE MIGRATION (2026-11-14)
-- Migration: 20261114_fail_closed_admin_and_clean_portfolio.sql
--
-- PURPOSE:
-- 1. Tighten public.is_studio_admin() to strictly FAIL-CLOSED:
--    Only explicitly allowlisted active users in public.admin_users receive
--    administrator privileges. An empty admin_users table grants access to NO ONE.
-- 2. Safely purge initial sample/fictional portfolio projects ('project-1'..'project-6')
--    from existing databases while preserving all real client-created records.
-- 3. Confirm unpublished state of Gold & Platinum packages.
-- 4. Re-verify Row Level Security (RLS) enforcement.
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. STRICT FAIL-CLOSED ADMIN AUTHORIZATION FUNCTION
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
  'Fail-closed studio administrator check. Grants access ONLY to explicitly active allowlisted users in public.admin_users.';

-- ------------------------------------------------------------------------------
-- 2. SAFE CLEANUP OF INITIAL SAMPLE PORTFOLIO PROJECTS
-- Targets only the initial sample identifiers. Real client projects remain untouched.
-- ------------------------------------------------------------------------------
DELETE FROM public.projects
WHERE id IN ('project-1', 'project-2', 'project-3', 'project-4', 'project-5', 'project-6');

-- ------------------------------------------------------------------------------
-- 3. VERIFY PACKAGES STATE
-- Silver is the initial confirmed package. Gold & Platinum remain unpublished.
-- ------------------------------------------------------------------------------
UPDATE public.packages
SET is_published = false,
    status_note = 'Package details to be announced.',
    description = 'Package details to be announced.'
WHERE slug IN ('gold', 'platinum');

-- ------------------------------------------------------------------------------
-- 4. RE-CONFIRM ROW LEVEL SECURITY ENFORCEMENT ON PROJECTS
-- Public visitors can only view published projects.
-- Only active studio admins can create, modify, or delete projects.
-- ------------------------------------------------------------------------------
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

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
