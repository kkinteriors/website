import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import type { AdminUser } from '../types';

const AUTH_STORAGE_KEY = 'kk_admin_session';

export const getStoredAdminUser = (): AdminUser | null => {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminUser;
    // Reject offline demo user if live Supabase is now configured
    if (isSupabaseConfigured() && parsed.id === 'demo-admin-id') {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
};

/**
 * Verify live Supabase session & admin status (called on /admin mount)
 */
export const verifyAdminSession = async (): Promise<AdminUser | null> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase.auth.getUser();
      if (error || !data.user) {
        localStorage.removeItem(AUTH_STORAGE_KEY);
        return null;
      }

      // Check admin_users allowlist (Strict fail-closed enforcement)
      const { data: allowlist, error: allowError } = await supabase
        .from('admin_users')
        .select('role, is_active')
        .eq('user_id', data.user.id)
        .maybeSingle();

      if (allowError || !allowlist || !allowlist.is_active) {
        await supabase.auth.signOut();
        localStorage.removeItem(AUTH_STORAGE_KEY);
        return null;
      }

      const verifiedUser: AdminUser = {
        id: data.user.id,
        email: data.user.email || '',
        role: allowlist.role || 'admin',
      };
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(verifiedUser));
      return verifiedUser;
    } catch {
      return getStoredAdminUser();
    }
  }

  return getStoredAdminUser();
};

/**
 * Log in to the Client Admin Dashboard
 */
export const loginAdmin = async (
  email: string,
  password: string
): Promise<{ success: boolean; user?: AdminUser; error?: string }> => {
  const cleanEmail = email.trim().toLowerCase();

  if (!cleanEmail || !password) {
    return { success: false, error: 'Please enter both your email address and password.' };
  }

  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      let authResult;
      try {
        authResult = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
      } catch (netErr: any) {
        if (netErr?.message?.toLowerCase().includes('fetch')) {
          // Transient network hiccup or cold start: retry once after 1 second
          await new Promise((resolve) => setTimeout(resolve, 1000));
          authResult = await supabase.auth.signInWithPassword({
            email: cleanEmail,
            password,
          });
        } else {
          throw netErr;
        }
      }

      let { data, error } = authResult;

      // If initial response returned a "Failed to fetch" error, retry once
      if (error && error.message?.toLowerCase().includes('fetch')) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const retryResult = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        data = retryResult.data;
        error = retryResult.error;
      }

      if (error) {
        const errorMsg = error.message || '';
        if (errorMsg.toLowerCase().includes('failed to fetch')) {
          return {
            success: false,
            error: 'Connection timeout connecting to Supabase. Please verify your internet connection or that the project is active.',
          };
        }
        return { success: false, error: errorMsg || 'Invalid email or password.' };
      }

      if (!data.user) {
        return { success: false, error: 'No user account found.' };
      }

      // Check admin_users allowlist (Strict fail-closed enforcement)
      const { data: allowlist, error: allowError } = await supabase
        .from('admin_users')
        .select('role, is_active')
        .eq('user_id', data.user.id)
        .maybeSingle();

      if (allowError || !allowlist || !allowlist.is_active) {
        await supabase.auth.signOut();
        return {
          success: false,
          error: 'Access denied: This account is not an active allowlisted administrator.',
        };
      }

      const adminUser: AdminUser = {
        id: data.user.id,
        email: data.user.email || cleanEmail,
        role: allowlist.role || 'admin',
      };

      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(adminUser));
      return { success: true, user: adminUser };
    } catch (err: any) {
      const msg = err?.message || '';
      if (msg.toLowerCase().includes('failed to fetch')) {
        return {
          success: false,
          error: 'Connection timeout connecting to Supabase. Please verify your internet connection or that the project is active.',
        };
      }
      return { success: false, error: msg || 'Authentication error.' };
    }
  }

  // Fallback Demo Login (for offline testing prior to plugging in production Supabase credentials)
  if (password.length >= 6) {
    const demoUser: AdminUser = {
      id: 'demo-admin-id',
      email: cleanEmail,
      role: 'admin',
    };
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(demoUser));
    return { success: true, user: demoUser };
  }

  return { success: false, error: 'Password must be at least 6 characters.' };
};

/**
 * Log out from the Client Admin Dashboard
 */
export const logoutAdmin = async (): Promise<void> => {
  const supabase = getSupabaseClient();
  if (isSupabaseConfigured() && supabase) {
    try {
      await supabase.auth.signOut();
    } catch (err) {
      console.warn('Error during Supabase signout:', err);
    }
  }
  localStorage.removeItem(AUTH_STORAGE_KEY);
  window.dispatchEvent(new Event('kk_auth_changed'));
};

/**
 * Password Recovery
 */
export const resetAdminPassword = async (
  email: string
): Promise<{ success: boolean; error?: string; message?: string }> => {
  const cleanEmail = email.trim().toLowerCase();
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
        redirectTo: `${window.location.origin}/admin/reset-password`,
      });
      if (error) {
        return { success: false, error: error.message };
      }
      return { success: true, message: 'Password reset link sent to your email address.' };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  }

  return {
    success: true,
    message: 'Demo mode: In live production, a secure password reset email will be dispatched.',
  };
};
