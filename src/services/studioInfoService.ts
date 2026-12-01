import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import type { StudioInfo } from '../types';

const LOCAL_STORAGE_KEY = 'kk_studio_info_store';

export const defaultStudioInfo: StudioInfo = {
  id: 'studio_about',
  headline: 'Spaces shaped around quiet proportion, natural warmth, and honest materials.',
  introParagraph:
    'KK Interior Design Studio is a distinguished interior design and architecture practice based in Nashik, Maharashtra, founded by interior designers Koyal Garud and Kunal Garud. With over 10 years of practice and more than 100 executed commissions across Nashik, Thane, Kalyan, and Mumbai, our studio designs tailored residential sanctuaries and refined commercial environments.',
  philosophyText:
    'We believe interior architecture should emerge from the rituals of those who inhabit it. By pairing raw natural materials with tailored joinery, understated textures, and disciplined light planning, we create spaces that age with grace.',
  approachText:
    'From initial concept sketches to 3D architectural visualization, material procurement, on-site supervision, and complete turnkey delivery, we orchestrate every detail with meticulous oversight.',
  commitmentText:
    'Operating from our atelier at SK Open Mall on College Road, Nashik, we maintain hands-on involvement on every site, collaborating with master carpenters, stonemasons, and metal artisans.',
  whyChooseUsEnabled: true,
  whyChooseUsItems: [
    {
      id: 'why-1',
      title: '10+ Years of Professional Architectural & Interior Practice',
      description: 'Over a decade of dedicated interior practice in Nashik and across Maharashtra.',
    },
    {
      id: 'why-2',
      title: '100+ Completed Residential & Commercial Commissions',
      description: 'Extensive portfolio spanning private residences and high-traffic commercial salons.',
    },
    {
      id: 'why-3',
      title: 'Bespoke Turnkey Delivery & Direct Site Supervision by Founders',
      description: 'Every project is personally designed and supervised on site by Koyal Garud and Kunal Garud.',
    },
    {
      id: 'why-4',
      title: 'Curated Material Integrity & Custom Architectural Joinery',
      description: 'Heirloom joinery, natural stones, and branded hardware with transparent BOQ accounting.',
    },
  ],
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
