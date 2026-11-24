import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import type { Testimonial } from '../types';

const LOCAL_STORAGE_KEY = 'kk_testimonials_store';

// Strictly empty verified seed: NEVER publish fabricated testimonials.
const initialTestimonialsSeed: Testimonial[] = [];

const getLocalTestimonials = (): Testimonial[] => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialTestimonialsSeed));
      return initialTestimonialsSeed;
    }
    return JSON.parse(raw);
  } catch {
    return initialTestimonialsSeed;
  }
};

const saveLocalTestimonials = (records: Testimonial[]) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(records));
    window.dispatchEvent(new Event('kk_testimonials_updated'));
  } catch (err) {
    console.error('Failed to save testimonials locally:', err);
  }
};

const mapRowToTestimonial = (row: Record<string, any>): Testimonial => ({
  id: row.id,
  clientName: row.client_name,
  location: row.location || '',
  reviewDate: row.review_date || '',
  projectType: row.project_type || 'Residential',
  rating: row.rating ?? 5,
  reviewText: row.review_text,
  projectId: row.project_id || undefined,
  clientPhoto: row.client_photo || '',
  photoPermissionGranted: row.photo_permission_granted ?? false,
  isSampleTemplate: row.is_sample_template ?? false,
  is_published: row.is_published ?? false,
  display_order: row.display_order ?? 0,
  created_at: row.created_at,
  updated_at: row.updated_at,
});

export const getPublishedTestimonials = async (): Promise<Testimonial[]> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .eq('is_published', true)
        .eq('is_sample_template', false)
        .order('display_order', { ascending: true });

      if (!error && data) {
        return data.map(mapRowToTestimonial);
      }
      if (error) console.warn('Error fetching published testimonials:', error.message);
      return [];
    } catch (err) {
      console.warn('Error fetching published testimonials:', err);
      return [];
    }
  }

  return getLocalTestimonials().filter((t) => t.is_published && !t.isSampleTemplate);
};

export const getAllTestimonials = async (): Promise<Testimonial[]> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .order('display_order', { ascending: true });

      if (!error && data) {
        return data.map(mapRowToTestimonial);
      }
      if (error) console.warn('Error fetching all testimonials:', error.message);
      return [];
    } catch (err) {
      console.warn('Error fetching all testimonials:', err);
      return [];
    }
  }

  return getLocalTestimonials();
};

export const createTestimonial = async (
  item: Omit<Testimonial, 'id'>
): Promise<{ success: boolean; data?: Testimonial; error?: string }> => {
  const id = `rev-${Date.now().toString(36)}`;
  const record: Testimonial = {
    ...item,
    id,
    rating: Math.max(1, Math.min(5, Number(item.rating) || 5)),
    is_published: item.isSampleTemplate ? false : Boolean(item.is_published),
    display_order: item.display_order ?? 99,
  };

  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const payload = {
        id,
        client_name: record.clientName.trim(),
        location: record.location.trim(),
        review_date: record.reviewDate.trim(),
        project_type: record.projectType.trim(),
        rating: record.rating,
        review_text: record.reviewText.trim(),
        project_id: record.projectId || null,
        client_photo: record.clientPhoto || '',
        photo_permission_granted: Boolean(record.photoPermissionGranted),
        is_sample_template: Boolean(record.isSampleTemplate),
        is_published: record.is_published,
        display_order: record.display_order ?? 99,
      };
      const { error } = await supabase.from('testimonials').insert([payload]);
      if (error) return { success: false, error: error.message };
      window.dispatchEvent(new Event('kk_testimonials_updated'));
      return { success: true, data: record };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to save review.' };
    }
  }

  const next = [...getLocalTestimonials(), record];
  saveLocalTestimonials(next);
  return { success: true, data: record };
};

export const updateTestimonial = async (
  id: string,
  updates: Partial<Testimonial>
): Promise<{ success: boolean; error?: string }> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const payload: Record<string, any> = { updated_at: new Date().toISOString() };
      if (updates.clientName !== undefined) payload.client_name = updates.clientName.trim();
      if (updates.location !== undefined) payload.location = updates.location.trim();
      if (updates.reviewDate !== undefined) payload.review_date = updates.reviewDate.trim();
      if (updates.projectType !== undefined) payload.project_type = updates.projectType.trim();
      if (updates.rating !== undefined) payload.rating = Math.max(1, Math.min(5, updates.rating));
      if (updates.reviewText !== undefined) payload.review_text = updates.reviewText.trim();
      if (updates.projectId !== undefined) payload.project_id = updates.projectId || null;
      if (updates.clientPhoto !== undefined) payload.client_photo = updates.clientPhoto;
      if (updates.photoPermissionGranted !== undefined)
        payload.photo_permission_granted = updates.photoPermissionGranted;
      if (updates.isSampleTemplate !== undefined)
        payload.is_sample_template = updates.isSampleTemplate;
      if (updates.is_published !== undefined) payload.is_published = updates.is_published;
      if (updates.display_order !== undefined) payload.display_order = updates.display_order;

      const { error } = await supabase.from('testimonials').update(payload).eq('id', id);
      if (error) return { success: false, error: error.message };
      window.dispatchEvent(new Event('kk_testimonials_updated'));
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to update review.' };
    }
  }

  const next = getLocalTestimonials().map((t) =>
    t.id === id
      ? {
          ...t,
          ...updates,
          is_published:
            (updates.isSampleTemplate ?? t.isSampleTemplate)
              ? false
              : (updates.is_published ?? t.is_published),
          updated_at: new Date().toISOString(),
        }
      : t
  );
  saveLocalTestimonials(next);
  return { success: true };
};

export const deleteTestimonial = async (id: string): Promise<{ success: boolean; error?: string }> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from('testimonials').delete().eq('id', id);
      if (error) return { success: false, error: error.message };
      window.dispatchEvent(new Event('kk_testimonials_updated'));
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to delete review.' };
    }
  }

  saveLocalTestimonials(getLocalTestimonials().filter((t) => t.id !== id));
  return { success: true };
};
