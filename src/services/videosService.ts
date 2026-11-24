import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import type { ProjectVideo } from '../types';

const LOCAL_STORAGE_KEY = 'kk_project_videos_store';

// No fabricated videos on initial public launch; admins publish authentic reels/walkthroughs via /admin.
const initialVideosSeed: ProjectVideo[] = [];

const getLocalVideos = (): ProjectVideo[] => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialVideosSeed));
      return initialVideosSeed;
    }
    return JSON.parse(raw);
  } catch {
    return initialVideosSeed;
  }
};

const saveLocalVideos = (records: ProjectVideo[]) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(records));
    window.dispatchEvent(new Event('kk_videos_updated'));
  } catch (err) {
    console.error('Failed to save project videos locally:', err);
  }
};

const mapRowToVideo = (row: Record<string, any>): ProjectVideo => ({
  id: row.id,
  title: row.title,
  projectId: row.project_id || undefined,
  category: row.category || 'Before & After',
  aspectRatio: row.aspect_ratio || '16:9',
  videoUrl: row.video_url,
  thumbnailUrl: row.thumbnail_url || '',
  caption: row.caption || '',
  durationLabel: row.duration_label || '',
  is_published: row.is_published ?? false,
  display_order: row.display_order ?? 0,
  created_at: row.created_at,
  updated_at: row.updated_at,
});

export const getPublishedVideos = async (): Promise<ProjectVideo[]> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('project_videos')
        .select('*')
        .eq('is_published', true)
        .order('display_order', { ascending: true });

      if (!error && data) {
        return data.map(mapRowToVideo);
      }
      if (error) console.warn('Error fetching published videos:', error.message);
      return [];
    } catch (err) {
      console.warn('Error fetching published videos:', err);
      return [];
    }
  }

  return getLocalVideos().filter((v) => v.is_published);
};

export const getAllVideos = async (): Promise<ProjectVideo[]> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('project_videos')
        .select('*')
        .order('display_order', { ascending: true });

      if (!error && data) {
        return data.map(mapRowToVideo);
      }
      if (error) console.warn('Error fetching all videos:', error.message);
      return [];
    } catch (err) {
      console.warn('Error fetching all videos:', err);
      return [];
    }
  }

  return getLocalVideos();
};

export const createProjectVideo = async (
  item: Omit<ProjectVideo, 'id'>
): Promise<{ success: boolean; data?: ProjectVideo; error?: string }> => {
  const id = `vid-${Date.now().toString(36)}`;
  const record: ProjectVideo = {
    ...item,
    id,
    is_published: Boolean(item.is_published),
    display_order: item.display_order ?? 99,
  };

  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const payload = {
        id,
        title: record.title.trim(),
        project_id: record.projectId || null,
        category: record.category,
        aspect_ratio: record.aspectRatio,
        video_url: record.videoUrl.trim(),
        thumbnail_url: record.thumbnailUrl.trim(),
        caption: record.caption.trim(),
        duration_label: (record.durationLabel || '').trim(),
        is_published: record.is_published,
        display_order: record.display_order ?? 99,
      };
      const { error } = await supabase.from('project_videos').insert([payload]);
      if (error) return { success: false, error: error.message };
      window.dispatchEvent(new Event('kk_videos_updated'));
      return { success: true, data: record };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to save video.' };
    }
  }

  const next = [...getLocalVideos(), record];
  saveLocalVideos(next);
  return { success: true, data: record };
};

export const updateProjectVideo = async (
  id: string,
  updates: Partial<ProjectVideo>
): Promise<{ success: boolean; error?: string }> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const payload: Record<string, any> = { updated_at: new Date().toISOString() };
      if (updates.title !== undefined) payload.title = updates.title.trim();
      if (updates.projectId !== undefined) payload.project_id = updates.projectId || null;
      if (updates.category !== undefined) payload.category = updates.category;
      if (updates.aspectRatio !== undefined) payload.aspect_ratio = updates.aspectRatio;
      if (updates.videoUrl !== undefined) payload.video_url = updates.videoUrl.trim();
      if (updates.thumbnailUrl !== undefined) payload.thumbnail_url = updates.thumbnailUrl.trim();
      if (updates.caption !== undefined) payload.caption = updates.caption.trim();
      if (updates.durationLabel !== undefined)
        payload.duration_label = (updates.durationLabel || '').trim();
      if (updates.is_published !== undefined) payload.is_published = updates.is_published;
      if (updates.display_order !== undefined) payload.display_order = updates.display_order;

      const { error } = await supabase.from('project_videos').update(payload).eq('id', id);
      if (error) return { success: false, error: error.message };
      window.dispatchEvent(new Event('kk_videos_updated'));
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to update video.' };
    }
  }

  const next = getLocalVideos().map((v) =>
    v.id === id ? { ...v, ...updates, updated_at: new Date().toISOString() } : v
  );
  saveLocalVideos(next);
  return { success: true };
};

export const deleteProjectVideo = async (
  id: string
): Promise<{ success: boolean; error?: string }> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from('project_videos').delete().eq('id', id);
      if (error) return { success: false, error: error.message };
      window.dispatchEvent(new Event('kk_videos_updated'));
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to delete video.' };
    }
  }

  saveLocalVideos(getLocalVideos().filter((v) => v.id !== id));
  return { success: true };
};
