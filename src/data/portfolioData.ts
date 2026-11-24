import type { Project } from '../types';

/**
 * Initial project portfolio.
 * Kept strictly empty by default.
 * Studio projects are populated manually via the Studio Admin Dashboard (/admin)
 * and persisted to Supabase (or local storage during offline preview).
 */
export const portfolioProjects: Project[] = [];
