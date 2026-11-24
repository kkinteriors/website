import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import type { EnquiryFormData, EnquiryRecord, EnquiryStatus } from '../types';
import { initialEnquiriesSeed } from './mockSeedData';

const LOCAL_STORAGE_KEY = 'kk_enquiries_store';
const COOLDOWN_STORAGE_KEY = 'kk_last_enquiry_ts';
const SUBMISSION_COOLDOWN_MS = 45 * 1000;

// Helper to get local fallback enquiries
const getLocalEnquiries = (): EnquiryRecord[] => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialEnquiriesSeed));
      return initialEnquiriesSeed;
    }
    return JSON.parse(raw);
  } catch {
    return initialEnquiriesSeed;
  }
};

const saveLocalEnquiries = (records: EnquiryRecord[]) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(records));
    window.dispatchEvent(new Event('kk_enquiries_updated'));
  } catch (err) {
    console.error('Failed to save enquiries to localStorage:', err);
  }
};

/**
 * Submit a customer enquiry from the public website contact form
 */
export const submitEnquiry = async (
  formData: EnquiryFormData
): Promise<{ success: boolean; data?: EnquiryRecord; error?: string }> => {
  // 1. Rate limiting / anti-flood check
  try {
    const lastTs = Number(localStorage.getItem(COOLDOWN_STORAGE_KEY) || '0');
    const elapsed = Date.now() - lastTs;
    if (lastTs > 0 && elapsed < SUBMISSION_COOLDOWN_MS) {
      const waitSeconds = Math.ceil((SUBMISSION_COOLDOWN_MS - elapsed) / 1000);
      return {
        success: false,
        error: `Please wait ${waitSeconds} seconds before submitting another enquiry.`,
      };
    }
  } catch {
    // ignore storage errors
  }

  // 2. Basic & length validation
  const cleanName = formData.fullName.trim();
  const cleanEmail = formData.email.trim().toLowerCase();
  const cleanPhone = formData.phone.trim();
  const cleanLocation = formData.propertyLocation.trim();
  const cleanMessage = formData.message.trim();

  if (cleanName.length < 2 || cleanName.length > 120) {
    return { success: false, error: 'Please enter a valid full name (2–120 characters).' };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || cleanEmail.length > 180) {
    return { success: false, error: 'Please enter a valid email address.' };
  }

  if (!/^[\d\s+\-()]{7,25}$/.test(cleanPhone)) {
    return { success: false, error: 'Please enter a valid contact phone number.' };
  }

  if (cleanLocation.length < 2 || cleanLocation.length > 150) {
    return { success: false, error: 'Please provide your property city or neighborhood.' };
  }

  if (cleanMessage.length < 10 || cleanMessage.length > 4000) {
    return {
      success: false,
      error: 'Please share at least 10 characters describing your space and requirements.',
    };
  }

  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const payload = {
        full_name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        project_type: formData.projectType.trim() || 'Residential Interiors',
        property_location: cleanLocation,
        approximate_budget: formData.approximateBudget,
        project_timeline: formData.projectTimeline,
        message: cleanMessage,
        status: 'New',
        admin_notes: '',
      };

      const { error } = await supabase.from('enquiries').insert([payload]);

      if (error) {
        console.error('Supabase enquiry submission error:', error);
        return { success: false, error: error.message || 'Database submission error. Please try again.' };
      }

      try {
        localStorage.setItem(COOLDOWN_STORAGE_KEY, String(Date.now()));
      } catch {
        // ignore
      }

      // Map back to camelCase frontend model
      const record: EnquiryRecord = {
        id: `enq-${Date.now().toString(36)}`,
        fullName: payload.full_name,
        email: payload.email,
        phone: payload.phone,
        projectType: payload.project_type,
        propertyLocation: payload.property_location,
        approximateBudget: payload.approximate_budget,
        projectTimeline: payload.project_timeline,
        message: payload.message,
        status: 'New',
        admin_notes: '',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      return { success: true, data: record };
    } catch (err: any) {
      console.error('Unexpected error submitting enquiry to Supabase:', err);
      return { success: false, error: err.message || 'Network error connecting to database.' };
    }
  }

  // Fallback to local storage (Demo Mode)
  const current = getLocalEnquiries();
  const newRecord: EnquiryRecord = {
    id: `enq-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`,
    ...formData,
    fullName: cleanName,
    email: cleanEmail,
    phone: cleanPhone,
    propertyLocation: cleanLocation,
    message: cleanMessage,
    status: 'New',
    admin_notes: 'Submitted via website in demo mode.',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  try {
    localStorage.setItem(COOLDOWN_STORAGE_KEY, String(Date.now()));
  } catch {
    // ignore
  }

  const updated = [newRecord, ...current];
  saveLocalEnquiries(updated);

  return { success: true, data: newRecord };
};

/**
 * Fetch all enquiries for the Client Admin Dashboard
 */
export const getAllEnquiries = async (): Promise<EnquiryRecord[]> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('enquiries')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching enquiries from Supabase:', error);
        return [];
      }

      return (data || []).map((row) => ({
        id: row.id,
        fullName: row.full_name,
        email: row.email,
        phone: row.phone,
        projectType: row.project_type,
        propertyLocation: row.property_location,
        approximateBudget: row.approximate_budget,
        projectTimeline: row.project_timeline,
        message: row.message,
        status: (row.status as EnquiryStatus) || 'New',
        admin_notes: row.admin_notes || '',
        created_at: row.created_at,
        updated_at: row.updated_at,
      }));
    } catch (err) {
      console.warn('Network error fetching Supabase enquiries:', err);
      return [];
    }
  }

  return getLocalEnquiries();
};

/**
 * Update the status of an enquiry (New, Contacted, Meeting Scheduled, etc.)
 */
export const updateEnquiryStatus = async (
  id: string,
  newStatus: EnquiryStatus
): Promise<{ success: boolean; error?: string }> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase
        .from('enquiries')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) {
        return { success: false, error: error.message };
      }
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  }

  // Local storage fallback
  const list = getLocalEnquiries();
  const updated = list.map((item) =>
    item.id === id ? { ...item, status: newStatus, updated_at: new Date().toISOString() } : item
  );
  saveLocalEnquiries(updated);
  return { success: true };
};

/**
 * Update private administrative notes for an enquiry
 */
export const updateEnquiryNotes = async (
  id: string,
  notes: string
): Promise<{ success: boolean; error?: string }> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase
        .from('enquiries')
        .update({ admin_notes: notes, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) {
        return { success: false, error: error.message };
      }
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  }

  // Local storage fallback
  const list = getLocalEnquiries();
  const updated = list.map((item) =>
    item.id === id ? { ...item, admin_notes: notes, updated_at: new Date().toISOString() } : item
  );
  saveLocalEnquiries(updated);
  return { success: true };
};

/**
 * Delete an enquiry after client confirmation
 */
export const deleteEnquiry = async (id: string): Promise<{ success: boolean; error?: string }> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from('enquiries').delete().eq('id', id);
      if (error) {
        return { success: false, error: error.message };
      }
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  }

  // Local storage fallback
  const list = getLocalEnquiries();
  const updated = list.filter((item) => item.id !== id);
  saveLocalEnquiries(updated);
  return { success: true };
};
