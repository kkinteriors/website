import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import type { SiteSettings } from '../types';

const LOCAL_STORAGE_KEY = 'kk_site_settings_store';

export const defaultSiteSettings: SiteSettings = {
  id: 'studio_default',
  businessName: 'KK Interiors & Designs',
  websiteUrl: 'https://kkinterior.co',
  tagline: 'Thoughtfully designed. Beautifully lived.',
  phone: '',
  whatsappNumber: '',
  email: 'inquiries@kkinterior.co',
  address: '',
  instagramUrl: '',
  pinterestUrl: '',
  facebookUrl: '',
  youtubeUrl: '',
  otherSocialLabel: '',
  otherSocialUrl: '',
  seoTitle: 'KK Interiors & Designs | Quiet Luxury & Architectural Interiors',
  seoDescription:
    'KK Interiors & Designs creates thoughtful, bespoke interiors and architectural living spaces grounded in quiet luxury, natural materials, and timeless design.',
  studioIntro: '',
  businessHours: '',
  whatsappEnabled: false,
  updated_at: new Date().toISOString(),
};

const getLocalSettings = (): SiteSettings => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(defaultSiteSettings));
      return defaultSiteSettings;
    }
    const parsed = JSON.parse(raw);
    // Sanitize any residual placeholder text from local cache
    if (parsed.phone && parsed.phone.includes('Placeholder')) parsed.phone = '';
    if (parsed.address && parsed.address.includes('Verify')) parsed.address = '';
    if (parsed.businessHours && parsed.businessHours.includes('Monday')) parsed.businessHours = '';
    return { ...defaultSiteSettings, ...parsed };
  } catch {
    return defaultSiteSettings;
  }
};

const saveLocalSettings = (settings: SiteSettings) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(settings));
    window.dispatchEvent(new Event('kk_settings_updated'));
  } catch (err) {
    console.error('Failed to save site settings locally:', err);
  }
};

/**
 * Fetch studio contact & website settings (Supabase with local fallback)
 */
export const getSiteSettings = async (): Promise<SiteSettings> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .eq('id', 'studio_default')
        .maybeSingle();

      if (error) {
        console.warn('Error fetching site settings from Supabase:', error);
        return getLocalSettings();
      }

      if (data) {
        return {
          id: data.id,
          businessName: data.business_name || defaultSiteSettings.businessName,
          websiteUrl: data.website_url || defaultSiteSettings.websiteUrl,
          tagline: data.tagline || defaultSiteSettings.tagline,
          phone: data.phone || defaultSiteSettings.phone,
          whatsappNumber: data.whatsapp_number || '',
          email: data.email || defaultSiteSettings.email,
          address: data.address || defaultSiteSettings.address,
          instagramUrl: data.instagram_url || '',
          pinterestUrl: data.pinterest_url || '',
          facebookUrl: data.facebook_url || '',
          youtubeUrl: data.youtube_url || '',
          otherSocialLabel: data.other_social_label || '',
          otherSocialUrl: data.other_social_url || '',
          seoTitle: data.seo_title || defaultSiteSettings.seoTitle,
          seoDescription: data.seo_description || defaultSiteSettings.seoDescription,
          studioIntro: data.studio_intro || defaultSiteSettings.studioIntro,
          businessHours: data.business_hours || defaultSiteSettings.businessHours,
          whatsappEnabled: data.whatsapp_enabled ?? true,
          updated_at: data.updated_at || new Date().toISOString(),
        };
      }
    } catch (err) {
      console.warn('Network error fetching site settings, using fallback:', err);
    }
  }

  return getLocalSettings();
};

/**
 * Save studio contact & website settings from Admin Dashboard
 */
export const updateSiteSettings = async (
  updates: Partial<SiteSettings>
): Promise<{ success: boolean; data?: SiteSettings; error?: string }> => {
  const current = await getSiteSettings();
  const merged: SiteSettings = {
    ...current,
    ...updates,
    id: 'studio_default',
    updated_at: new Date().toISOString(),
  };

  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const dbPayload = {
        id: 'studio_default',
        business_name: merged.businessName.trim(),
        website_url: merged.websiteUrl.trim() || 'https://kkinterior.co',
        tagline: merged.tagline.trim(),
        phone: merged.phone.trim(),
        whatsapp_number: merged.whatsappNumber.trim(),
        email: merged.email.trim(),
        address: merged.address.trim(),
        instagram_url: merged.instagramUrl.trim(),
        pinterest_url: merged.pinterestUrl.trim(),
        facebook_url: merged.facebookUrl.trim(),
        youtube_url: merged.youtubeUrl.trim(),
        other_social_label: merged.otherSocialLabel.trim(),
        other_social_url: merged.otherSocialUrl.trim(),
        seo_title: merged.seoTitle.trim(),
        seo_description: merged.seoDescription.trim(),
        studio_intro: merged.studioIntro.trim(),
        business_hours: merged.businessHours.trim(),
        whatsapp_enabled: merged.whatsappEnabled,
        updated_at: merged.updated_at,
      };

      const { error } = await supabase.from('site_settings').upsert([dbPayload]);

      if (error) {
        return { success: false, error: error.message };
      }

      saveLocalSettings(merged);
      return { success: true, data: merged };
    } catch (err: any) {
      return { success: false, error: err.message || 'Network error saving settings.' };
    }
  }

  saveLocalSettings(merged);
  return { success: true, data: merged };
};

/**
 * Format a raw phone/WhatsApp number for wa.me links (digits only).
 * Returns null if unconfigured, placeholder text, or too short.
 */
export const sanitizeWhatsAppDigits = (raw?: string): string | null => {
  if (!raw || raw.toLowerCase().includes('placeholder') || raw.toLowerCase().includes('verify')) {
    return null;
  }
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) {
    return null;
  }
  return digits;
};

/**
 * Build an encoded WhatsApp direct conversation URL
 */
export const buildWhatsAppUrl = (
  phoneOrWhatsapp?: string,
  customMessage = 'Hello KK Interiors & Designs, I would like to discuss an interior design project.'
): string | null => {
  const digits = sanitizeWhatsAppDigits(phoneOrWhatsapp);
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(customMessage)}`;
};
