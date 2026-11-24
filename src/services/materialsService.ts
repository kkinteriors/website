import { materialPalette } from '../data/materialsData';
import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import type { MaterialItem } from '../types';

const LOCAL_STORAGE_KEY = 'kk_materials_store';

const initialMaterialsSeed: MaterialItem[] = materialPalette.map((m, idx) => ({
  ...m,
  is_published: false,
  display_order: idx + 1,
}));

const getLocalMaterials = (): MaterialItem[] => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialMaterialsSeed));
      return initialMaterialsSeed;
    }
    return JSON.parse(raw);
  } catch {
    return initialMaterialsSeed;
  }
};

const saveLocalMaterials = (records: MaterialItem[]) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(records));
    window.dispatchEvent(new Event('kk_materials_updated'));
  } catch (err) {
    console.error('Failed to save materials locally:', err);
  }
};

const mapRowToMaterial = (row: Record<string, any>): MaterialItem => ({
  id: row.id,
  name: row.name,
  category: row.category || 'Natural Stone',
  finish: row.finish || '',
  image: row.image,
  tactileDescription: row.tactile_description || '',
  designRole: row.design_role || '',
  pairingNotes: row.pairing_notes || '',
  is_published: row.is_published ?? false,
  display_order: row.display_order ?? 0,
  created_at: row.created_at,
  updated_at: row.updated_at,
});

export const getPublishedMaterials = async (): Promise<MaterialItem[]> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('materials')
        .select('*')
        .eq('is_published', true)
        .order('display_order', { ascending: true });

      if (!error && data) {
        return data.map(mapRowToMaterial);
      }
      if (error) {
        console.warn('Error fetching published materials:', error.message);
      }
      return [];
    } catch (err) {
      console.warn('Error fetching published materials:', err);
      return [];
    }
  }

  return getLocalMaterials().filter((m) => m.is_published !== false);
};

export const getAllMaterials = async (): Promise<MaterialItem[]> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('materials')
        .select('*')
        .order('display_order', { ascending: true });

      if (!error && data) {
        return data.map(mapRowToMaterial);
      }
      if (error) {
        console.warn('Error fetching all materials:', error.message);
      }
      return [];
    } catch (err) {
      console.warn('Error fetching all materials:', err);
      return [];
    }
  }

  return getLocalMaterials();
};

export const createMaterial = async (
  item: Omit<MaterialItem, 'id'>
): Promise<{ success: boolean; data?: MaterialItem; error?: string }> => {
  const id = `mat-${Date.now().toString(36)}`;
  const record: MaterialItem = {
    ...item,
    id,
    is_published: item.is_published ?? true,
    display_order: item.display_order ?? 99,
  };

  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const payload = {
        id,
        name: record.name.trim(),
        category: record.category.trim(),
        finish: record.finish.trim(),
        image: record.image,
        tactile_description: record.tactileDescription.trim(),
        design_role: record.designRole.trim(),
        pairing_notes: record.pairingNotes.trim(),
        is_published: record.is_published ?? true,
        display_order: record.display_order ?? 99,
      };
      const { error } = await supabase.from('materials').insert([payload]);
      if (error) return { success: false, error: error.message };
      window.dispatchEvent(new Event('kk_materials_updated'));
      return { success: true, data: record };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to save material.' };
    }
  }

  const next = [...getLocalMaterials(), record];
  saveLocalMaterials(next);
  return { success: true, data: record };
};

export const updateMaterial = async (
  id: string,
  updates: Partial<MaterialItem>
): Promise<{ success: boolean; error?: string }> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const payload: Record<string, any> = { updated_at: new Date().toISOString() };
      if (updates.name !== undefined) payload.name = updates.name.trim();
      if (updates.category !== undefined) payload.category = updates.category.trim();
      if (updates.finish !== undefined) payload.finish = updates.finish.trim();
      if (updates.image !== undefined) payload.image = updates.image;
      if (updates.tactileDescription !== undefined)
        payload.tactile_description = updates.tactileDescription.trim();
      if (updates.designRole !== undefined) payload.design_role = updates.designRole.trim();
      if (updates.pairingNotes !== undefined) payload.pairing_notes = updates.pairingNotes.trim();
      if (updates.is_published !== undefined) payload.is_published = updates.is_published;
      if (updates.display_order !== undefined) payload.display_order = updates.display_order;

      const { error } = await supabase.from('materials').update(payload).eq('id', id);
      if (error) return { success: false, error: error.message };
      window.dispatchEvent(new Event('kk_materials_updated'));
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to update material.' };
    }
  }

  const next = getLocalMaterials().map((m) =>
    m.id === id ? { ...m, ...updates, updated_at: new Date().toISOString() } : m
  );
  saveLocalMaterials(next);
  return { success: true };
};

export const deleteMaterial = async (id: string): Promise<{ success: boolean; error?: string }> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from('materials').delete().eq('id', id);
      if (error) return { success: false, error: error.message };
      window.dispatchEvent(new Event('kk_materials_updated'));
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to delete material.' };
    }
  }

  saveLocalMaterials(getLocalMaterials().filter((m) => m.id !== id));
  return { success: true };
};
