import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
]);
const ALLOWED_IMAGE_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp', 'avif']);

const ALLOWED_VIDEO_MIME_TYPES = new Set(['video/mp4', 'video/webm', 'video/quicktime']);
const ALLOWED_VIDEO_EXTENSIONS = new Set(['mp4', 'webm', 'mov']);

export const uploadStudioAsset = async (
  file: File,
  folder: 'projects' | 'materials' | 'testimonials' | 'videos' | 'thumbnails',
  kind: 'image' | 'video',
  onProgress?: (percent: number) => void
): Promise<{ success: boolean; url?: string; error?: string }> => {
  const rawExt = (file.name.split('.').pop() || '').toLowerCase().trim();

  if (kind === 'image') {
    if (!ALLOWED_IMAGE_MIME_TYPES.has(file.type) || !ALLOWED_IMAGE_EXTENSIONS.has(rawExt)) {
      return {
        success: false,
        error: 'Unsupported image format. Please upload a JPG, PNG, WebP, or AVIF image.',
      };
    }
    if (file.size > 10 * 1024 * 1024) {
      return { success: false, error: 'Image size exceeds 10MB. Please optimize before uploading.' };
    }
  } else {
    if (!ALLOWED_VIDEO_MIME_TYPES.has(file.type) || !ALLOWED_VIDEO_EXTENSIONS.has(rawExt)) {
      return {
        success: false,
        error: 'Unsupported video format. Please upload an MP4, WebM, or MOV file.',
      };
    }
    if (file.size > 50 * 1024 * 1024) {
      return {
        success: false,
        error: 'Video size exceeds 50MB. Consider compressing or linking a hosted URL.',
      };
    }
  }

  const supabase = getSupabaseClient();
  const bucket = folder === 'projects' && kind === 'image' ? 'project-images' : 'studio-media';

  if (isSupabaseConfigured() && supabase) {
    try {
      onProgress?.(20);
      const fileExt = rawExt || (kind === 'image' ? 'webp' : 'mp4');
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
      const filePath = `${folder}/${fileName}`;
      onProgress?.(50);

      const { data, error } = await supabase.storage.from(bucket).upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      });

      if (error) {
        return { success: false, error: error.message };
      }

      onProgress?.(90);
      const { data: publicUrlData } = supabase.storage.from(bucket).getPublicUrl(data.path);
      onProgress?.(100);
      return { success: true, url: publicUrlData.publicUrl };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Storage upload failed.' };
    }
  }

  // Offline preview fallback (note: avoid storing multi-megabyte dataURLs in localStorage unnecessarily)
  if (kind === 'video' && file.size > 8 * 1024 * 1024) {
    return {
      success: false,
      error:
        'In offline demo mode, direct video files above 8MB cannot be stored locally. Paste an MP4/YouTube/Vimeo URL or connect Supabase Storage.',
    };
  }

  return new Promise((resolve) => {
    onProgress?.(40);
    const reader = new FileReader();
    reader.onload = () => {
      onProgress?.(100);
      resolve({ success: true, url: reader.result as string });
    };
    reader.onerror = () => resolve({ success: false, error: 'Could not read selected file.' });
    reader.readAsDataURL(file);
  });
};
