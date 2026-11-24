import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import type { StudioInfo } from '../types';

const LOCAL_STORAGE_KEY = 'kk_studio_info_store';

export const defaultStudioInfo: StudioInfo = {
  id: 'studio_about',
  headline: 'Spaces shaped around quiet proportion, daylight, and honest materials.',
  introParagraph: '',
  philosophyText: '',
  approachText: '',
  commitmentText: '',
  whyChooseUsEnabled: false,
  whyChooseUsItems: [],
  updated_at: new Date().toISOString(),
};

const getLocalStudioInfo = (): StudioInfo => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(defaultStudioInfo));
      return defaultStudioInfo;
    }
    const parsed: StudioInfo = JSON.parse(raw);
    if (parsed.introParagraph && (parsed.introParagraph.includes('Delhi') || parsed.introParagraph.includes('preparation'))) {
      parsed.introParagraph = '';
    }
    return { ...defaultStudioInfo, ...parsed };
  } catch {
    return defaultStudioInfo;
  }
};

const saveLocalStudioInfo = (info: StudioInfo) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(info));
    window.dispatchEvent(new Event('kk_studio_info_updated'));
  } catch (err) {
    console.error('Failed to save studio info locally:', err);
  }
};

export const getStudioInfo = async (): Promise<StudioInfo> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('studio_info')
        .select('*')
        .eq('id', 'studio_about')
        .maybeSingle();

      if (!error && data) {
        return {
          id: data.id,
          headline: data.headline || defaultStudioInfo.headline,
          introParagraph: data.intro_paragraph || defaultStudioInfo.introParagraph,
          philosophyText: data.philosophy_text || defaultStudioInfo.philosophyText,
          approachText: data.approach_text || defaultStudioInfo.approachText,
          commitmentText: data.commitment_text || defaultStudioInfo.commitmentText,
          whyChooseUsEnabled: data.why_choose_us_enabled ?? false,
          whyChooseUsItems: Array.isArray(data.why_choose_us_items)
            ? data.why_choose_us_items
            : defaultStudioInfo.whyChooseUsItems,
          updated_at: data.updated_at || new Date().toISOString(),
        };
      }
    } catch (err) {
      console.warn('Error fetching studio info:', err);
    }
  }

  return getLocalStudioInfo();
};

export const updateStudioInfo = async (
  updates: Partial<StudioInfo>
): Promise<{ success: boolean; data?: StudioInfo; error?: string }> => {
  const current = await getStudioInfo();
  const merged: StudioInfo = {
    ...current,
    ...updates,
    id: 'studio_about',
    updated_at: new Date().toISOString(),
  };

  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const payload = {
        id: 'studio_about',
        headline: merged.headline.trim(),
        intro_paragraph: merged.introParagraph.trim(),
        philosophy_text: merged.philosophyText.trim(),
        approach_text: merged.approachText.trim(),
        commitment_text: merged.commitmentText.trim(),
        why_choose_us_enabled: Boolean(merged.whyChooseUsEnabled),
        why_choose_us_items: merged.whyChooseUsItems,
        updated_at: merged.updated_at,
      };
      const { error } = await supabase.from('studio_info').upsert([payload]);
      if (error) return { success: false, error: error.message };
      saveLocalStudioInfo(merged);
      return { success: true, data: merged };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to update studio info.' };
    }
  }

  saveLocalStudioInfo(merged);
  return { success: true, data: merged };
};
