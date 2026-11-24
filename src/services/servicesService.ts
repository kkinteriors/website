import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import type { Service } from '../types';
import { initialServicesSeed } from './mockSeedData';

const LOCAL_STORAGE_KEY = 'kk_services_store';

const getLocalServices = (): Service[] => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialServicesSeed));
      return initialServicesSeed;
    }
    return JSON.parse(raw);
  } catch {
    return initialServicesSeed;
  }
};

const saveLocalServices = (records: Service[]) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(records));
    window.dispatchEvent(new Event('kk_services_updated'));
  } catch (err) {
    console.error('Failed to save services to localStorage:', err);
  }
};

/**
 * Fetch published services for the public website
 */
export const getPublishedServices = async (): Promise<Service[]> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('is_published', true)
        .order('display_order', { ascending: true });

      if (error) {
        console.warn('Error fetching services from Supabase:', error);
        return getLocalServices().filter((s) => s.is_published !== false);
      }

      if (data) {
        return data.map((row) => ({
          id: row.id,
          number: row.number,
          title: row.title,
          tagline: row.tagline || '',
          description: row.description,
          startingPrice: row.starting_price || '',
          scopeItems: row.scope_items || [],
          image: row.image,
          is_published: row.is_published ?? true,
          display_order: row.display_order ?? 0,
        }));
      }
    } catch (err) {
      console.warn('Network error fetching services:', err);
    }
  }

  return getLocalServices().filter((s) => s.is_published !== false);
};

/**
 * Fetch all services for Admin
 */
export const getAllServices = async (): Promise<Service[]> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) {
        console.warn('Error fetching all services from Supabase:', error);
        return getLocalServices();
      }

      if (data) {
        return data.map((row) => ({
          id: row.id,
          number: row.number,
          title: row.title,
          tagline: row.tagline || '',
          description: row.description,
          startingPrice: row.starting_price || '',
          scopeItems: row.scope_items || [],
          image: row.image,
          is_published: row.is_published ?? true,
          display_order: row.display_order ?? 0,
        }));
      }
    } catch (err) {
      console.warn('Network error fetching all services:', err);
    }
  }

  return getLocalServices();
};

/**
 * Create a new service
 */
export const createService = async (
  service: Omit<Service, 'id'>
): Promise<{ success: boolean; data?: Service; error?: string }> => {
  const generatedId = `srv-${Date.now().toString(36)}`;
  const newService: Service = {
    ...service,
    id: generatedId,
    is_published: service.is_published ?? true,
    display_order: service.display_order ?? 99,
  };

  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const payload = {
        id: generatedId,
        number: service.number,
        title: service.title,
        tagline: service.tagline || '',
        description: service.description,
        starting_price: service.startingPrice || '',
        scope_items: service.scopeItems || [],
        image: service.image,
        is_published: service.is_published ?? true,
        display_order: service.display_order ?? 99,
      };

      const { error } = await supabase.from('services').insert([payload]).select().single();
      if (error) {
        return { success: false, error: error.message };
      }
      window.dispatchEvent(new Event('kk_services_updated'));
      return { success: true, data: newService };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  }

  // Local fallback
  const list = getLocalServices();
  const updated = [...list, newService];
  saveLocalServices(updated);
  return { success: true, data: newService };
};

/**
 * Update service details
 */
export const updateService = async (
  id: string,
  updates: Partial<Service>
): Promise<{ success: boolean; error?: string }> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const payload: Record<string, any> = {
        updated_at: new Date().toISOString(),
      };

      if (updates.number !== undefined) payload.number = updates.number;
      if (updates.title !== undefined) payload.title = updates.title;
      if (updates.tagline !== undefined) payload.tagline = updates.tagline;
      if (updates.description !== undefined) payload.description = updates.description;
      if (updates.startingPrice !== undefined) payload.starting_price = updates.startingPrice;
      if (updates.scopeItems !== undefined) payload.scope_items = updates.scopeItems;
      if (updates.image !== undefined) payload.image = updates.image;
      if (updates.is_published !== undefined) payload.is_published = updates.is_published;
      if (updates.display_order !== undefined) payload.display_order = updates.display_order;

      const { error } = await supabase.from('services').update(payload).eq('id', id);
      if (error) {
        return { success: false, error: error.message };
      }
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  }

  // Local fallback
  const list = getLocalServices();
  const updated = list.map((item) => (item.id === id ? { ...item, ...updates } : item));
  saveLocalServices(updated);
  return { success: true };
};

/**
 * Toggle whether a service is published on the public website
 */
export const toggleServicePublish = async (
  id: string,
  isPublished: boolean
): Promise<{ success: boolean; error?: string }> => {
  return updateService(id, { is_published: isPublished });
};

/**
 * Delete a service after confirmation
 */
export const deleteService = async (id: string): Promise<{ success: boolean; error?: string }> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from('services').delete().eq('id', id);
      if (error) {
        return { success: false, error: error.message };
      }
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  }

  // Local fallback
  const list = getLocalServices();
  const updated = list.filter((item) => item.id !== id);
  saveLocalServices(updated);
  return { success: true };
};
