import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import type { Project } from '../types';

const LOCAL_STORAGE_KEY = 'kk_projects_store';

const getLocalProjects = (): Project[] => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([]));
      return [];
    }
    const parsed: Project[] = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Sanitize any residual legacy sample projects (project-1 through project-6) or test entries
    const sanitized = parsed.filter(
      (p) =>
        !['project-1', 'project-2', 'project-3', 'project-4', 'project-5', 'project-6'].includes(p.id) &&
        p.title?.toLowerCase().trim() !== 'timepass' &&
        p.description?.toLowerCase().trim() !== 'timepass'
    );
    if (sanitized.length !== parsed.length) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(sanitized));
    }
    return sanitized;
  } catch {
    return [];
  }
};

const saveLocalProjects = (records: Project[]) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(records));
    window.dispatchEvent(new Event('kk_projects_updated'));
  } catch (err) {
    console.error('Failed to save projects to localStorage:', err);
  }
};

const mapRowToProject = (row: Record<string, any>): Project => ({
  id: row.id,
  slug: row.slug,
  title: row.title,
  category: row.category,
  location: row.location,
  year: row.year,
  completionDate: row.completion_date || '',
  area: row.area,
  tagline: row.tagline || '',
  shortOverview: row.short_overview || '',
  description: row.description,
  concept: row.concept || '',
  materials: row.materials || [],
  keyFeatures: row.key_features || [],
  heroImage: row.hero_image,
  beforeImage: row.before_image || '',
  afterImage: row.after_image || '',
  videoUrl: row.video_url || '',
  galleryImages: row.gallery_images || [],
  featured: row.featured ?? false,
  is_published: row.is_published ?? true,
  display_order: row.display_order ?? 0,
});

/**
 * Fetch published projects for the public website
 */
export const getPublishedProjects = async (): Promise<Project[]> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('is_published', true)
        .order('display_order', { ascending: true });

      if (error) {
        console.warn('Error fetching published projects from Supabase:', error);
        return getLocalProjects().filter((p) => p.is_published !== false);
      }

      if (data) {
        return data.map(mapRowToProject);
      }
    } catch (err) {
      console.warn('Network error fetching projects, using fallback:', err);
    }
  }

  // Fallback to local
  return getLocalProjects().filter((p) => p.is_published !== false);
};

/**
 * Fetch all projects (including unpublished drafts) for Admin
 */
export const getAllProjects = async (): Promise<Project[]> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) {
        console.warn('Error fetching all projects from Supabase:', error);
        return getLocalProjects();
      }

      if (data) {
        return data.map(mapRowToProject);
      }
    } catch (err) {
      console.warn('Network error fetching all projects:', err);
    }
  }

  return getLocalProjects();
};

/**
 * Create a new project
 */
export const createProject = async (
  project: Omit<Project, 'id' | 'slug'> & { slug?: string }
): Promise<{ success: boolean; data?: Project; error?: string }> => {
  const generatedId = `proj-${Date.now().toString(36)}`;
  const slug =
    project.slug ||
    project.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

  const newProject: Project = {
    ...project,
    id: generatedId,
    slug,
    is_published: project.is_published ?? false,
    display_order: project.display_order ?? 99,
  };

  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const payload = {
        id: generatedId,
        slug,
        title: project.title,
        category: project.category,
        location: project.location,
        year: project.year,
        completion_date: project.completionDate || '',
        area: project.area,
        tagline: project.tagline || '',
        short_overview: project.shortOverview || '',
        description: project.description,
        concept: project.concept || '',
        materials: project.materials || [],
        key_features: project.keyFeatures || [],
        hero_image: project.heroImage,
        before_image: project.beforeImage || '',
        after_image: project.afterImage || '',
        video_url: project.videoUrl || '',
        gallery_images: project.galleryImages || [],
        featured: project.featured ?? false,
        is_published: project.is_published ?? false,
        display_order: project.display_order ?? 99,
      };

      const { error } = await supabase.from('projects').insert([payload]);

      if (error) {
        return { success: false, error: error.message };
      }

      window.dispatchEvent(new Event('kk_projects_updated'));
      return { success: true, data: newProject };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  }

  // Local fallback
  const list = getLocalProjects();
  const updated = [...list, newProject];
  saveLocalProjects(updated);
  return { success: true, data: newProject };
};

/**
 * Update an existing project
 */
export const updateProject = async (
  id: string,
  updates: Partial<Project>
): Promise<{ success: boolean; error?: string }> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const payload: Record<string, any> = {
        updated_at: new Date().toISOString(),
      };

      if (updates.title !== undefined) payload.title = updates.title;
      if (updates.category !== undefined) payload.category = updates.category;
      if (updates.location !== undefined) payload.location = updates.location;
      if (updates.year !== undefined) payload.year = updates.year;
      if (updates.completionDate !== undefined) payload.completion_date = updates.completionDate;
      if (updates.area !== undefined) payload.area = updates.area;
      if (updates.tagline !== undefined) payload.tagline = updates.tagline;
      if (updates.shortOverview !== undefined) payload.short_overview = updates.shortOverview;
      if (updates.description !== undefined) payload.description = updates.description;
      if (updates.concept !== undefined) payload.concept = updates.concept;
      if (updates.materials !== undefined) payload.materials = updates.materials;
      if (updates.keyFeatures !== undefined) payload.key_features = updates.keyFeatures;
      if (updates.heroImage !== undefined) payload.hero_image = updates.heroImage;
      if (updates.beforeImage !== undefined) payload.before_image = updates.beforeImage;
      if (updates.afterImage !== undefined) payload.after_image = updates.afterImage;
      if (updates.videoUrl !== undefined) payload.video_url = updates.videoUrl;
      if (updates.galleryImages !== undefined) payload.gallery_images = updates.galleryImages;
      if (updates.featured !== undefined) payload.featured = updates.featured;
      if (updates.is_published !== undefined) payload.is_published = updates.is_published;
      if (updates.display_order !== undefined) payload.display_order = updates.display_order;

      const { error } = await supabase.from('projects').update(payload).eq('id', id);

      if (error) {
        return { success: false, error: error.message };
      }
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  }

  // Local fallback
  const list = getLocalProjects();
  const updated = list.map((item) => (item.id === id ? { ...item, ...updates } : item));
  saveLocalProjects(updated);
  return { success: true };
};

/**
 * Toggle whether a project is published on the public website
 */
export const toggleProjectPublish = async (
  id: string,
  isPublished: boolean
): Promise<{ success: boolean; error?: string }> => {
  return updateProject(id, { is_published: isPublished });
};

/**
 * Delete a project after confirmation
 */
export const deleteProject = async (id: string): Promise<{ success: boolean; error?: string }> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) {
        return { success: false, error: error.message };
      }
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  }

  // Local fallback
  const list = getLocalProjects();
  const updated = list.filter((item) => item.id !== id);
  saveLocalProjects(updated);
  return { success: true };
};

/**
 * Upload a project photograph to Supabase Storage (with fallback to dataURL)
 */
export const uploadProjectPhotograph = async (
  file: File,
  onProgress?: (percent: number) => void
): Promise<{ success: boolean; url?: string; error?: string }> => {
  // Validate file type & size (max 10MB)
  const ALLOWED_MIME = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
  const ext = (file.name.split('.').pop() || '').toLowerCase().trim();
  const ALLOWED_EXT = ['jpg', 'jpeg', 'png', 'webp', 'avif'];

  const isMimeOk = ALLOWED_MIME.includes(file.type);
  const isExtOk = ALLOWED_EXT.includes(ext);

  if (!isMimeOk && !isExtOk) {
    return { success: false, error: 'Please upload an image file (JPG, PNG, WebP, or AVIF).' };
  }

  if (file.size > 10 * 1024 * 1024) {
    return { success: false, error: 'File size exceeds 10MB. Please upload an optimized image.' };
  }

  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      if (onProgress) onProgress(20);

      const cleanFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const fileName = `${Date.now()}-${cleanFileName}`;
      const filePath = `projects/${fileName}`;

      if (onProgress) onProgress(50);

      const { data, error } = await supabase.storage.from('project-images').upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      });

      if (error) {
        console.warn('Supabase storage upload error, using local preview fallback:', error);
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => {
            if (onProgress) onProgress(100);
            resolve({ success: true, url: reader.result as string });
          };
          reader.onerror = () => {
            resolve({ success: false, error: error.message });
          };
          reader.readAsDataURL(file);
        });
      }

      if (onProgress) onProgress(90);

      const { data: publicUrlData } = supabase.storage.from('project-images').getPublicUrl(data.path);

      if (onProgress) onProgress(100);

      return { success: true, url: publicUrlData.publicUrl };
    } catch (err: any) {
      console.warn('Storage exception, using local preview fallback:', err);
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (onProgress) onProgress(100);
          resolve({ success: true, url: reader.result as string });
        };
        reader.onerror = () => {
          resolve({ success: false, error: err?.message || 'Could not process photograph file.' });
        };
        reader.readAsDataURL(file);
      });
    }
  }

  // Local fallback for demo mode: create base64 preview URL
  return new Promise((resolve) => {
    if (onProgress) onProgress(40);
    const reader = new FileReader();
    reader.onload = () => {
      if (onProgress) onProgress(100);
      resolve({ success: true, url: reader.result as string });
    };
    reader.onerror = () => {
      resolve({ success: false, error: 'Could not process photograph file.' });
    };
    reader.readAsDataURL(file);
  });
};
