import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import type { PackageFeature, PackageTier } from '../types';

const LOCAL_STORAGE_KEY = 'kk_packages_store';

// All tiers start as unpublished drafts until explicitly approved and published by studio principal
export const defaultPackagesSeed: PackageTier[] = [
  {
    id: 'pkg-silver',
    slug: 'silver',
    name: 'Silver',
    subtitle: '',
    description: '',
    priceLabel: 'Custom Quote Upon Consultation',
    showPrice: false,
    statusNote: 'Awaiting client scope confirmation.',
    highlighted: false,
    is_published: false,
    display_order: 1,
    features: [],
  },
  {
    id: 'pkg-gold',
    slug: 'gold',
    name: 'Gold',
    subtitle: '',
    description: '',
    priceLabel: 'Custom Quote Upon Consultation',
    showPrice: false,
    statusNote: 'Awaiting client scope confirmation.',
    highlighted: false,
    is_published: false,
    display_order: 2,
    features: [],
  },
  {
    id: 'pkg-platinum',
    slug: 'platinum',
    name: 'Platinum',
    subtitle: '',
    description: '',
    priceLabel: 'Custom Quote Upon Consultation',
    showPrice: false,
    statusNote: 'Awaiting client scope confirmation.',
    highlighted: false,
    is_published: false,
    display_order: 3,
    features: [],
  },
];

const getLocalPackages = (): PackageTier[] => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(defaultPackagesSeed));
      return defaultPackagesSeed;
    }
    const parsed: PackageTier[] = JSON.parse(raw);
    // Sanitize any legacy seed state where silver was auto-published with invented features
    const sanitized = parsed.map((p) => {
      if (['pkg-silver', 'pkg-gold', 'pkg-platinum'].includes(p.id) && !p.updated_at) {
        return { ...p, is_published: false, features: [] };
      }
      return p;
    });
    return sanitized;
  } catch {
    return defaultPackagesSeed;
  }
};

const saveLocalPackages = (records: PackageTier[]) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(records));
    window.dispatchEvent(new Event('kk_packages_updated'));
  } catch (err) {
    console.error('Failed to save packages locally:', err);
  }
};

const fetchPackagesFromSupabase = async (onlyPublished: boolean): Promise<PackageTier[] | null> => {
  const supabase = getSupabaseClient();
  if (!isSupabaseConfigured() || !supabase) return null;

  try {
    let query = supabase.from('packages').select('*').order('display_order', { ascending: true });
    if (onlyPublished) query = query.eq('is_published', true);

    const { data: pkgRows, error: pkgError } = await query;
    if (pkgError || !pkgRows) {
      if (pkgError) console.warn('Error fetching packages from Supabase:', pkgError.message);
      return [];
    }

    const { data: featureRows } = await supabase
      .from('package_features')
      .select('*')
      .order('display_order', { ascending: true });

    return pkgRows.map((row) => ({
      id: row.id,
      slug: row.slug,
      name: row.name,
      subtitle: row.subtitle || '',
      description: row.description || '',
      priceLabel: row.price_label || 'Custom Quote Upon Consultation',
      showPrice: Boolean(row.show_price),
      statusNote: row.status_note || '',
      highlighted: Boolean(row.highlighted),
      is_published: Boolean(row.is_published),
      display_order: row.display_order ?? 0,
      updated_at: row.updated_at,
      features: (featureRows || [])
        .filter((f) => f.package_id === row.id)
        .map((f): PackageFeature => ({
          id: f.id,
          packageId: f.package_id,
          featureText: f.feature_text,
          included: Boolean(f.included),
          note: f.note || '',
          display_order: f.display_order ?? 0,
        })),
    }));
  } catch (err) {
    console.warn('Error fetching packages from Supabase:', err);
    return [];
  }
};

export const getPublicPackageTiers = async (): Promise<{
  publishedTiers: PackageTier[];
}> => {
  const remotePublished = await fetchPackagesFromSupabase(true);
  const list =
    remotePublished !== null
      ? remotePublished
      : getLocalPackages().filter((p) => p.is_published);
  const sorted = [...list].sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));
  return {
    publishedTiers: sorted,
  };
};

export const getAllPackagesAdmin = async (): Promise<PackageTier[]> => {
  const remoteAll = await fetchPackagesFromSupabase(false);
  const list = remoteAll !== null ? remoteAll : getLocalPackages();
  return [...list].sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));
};

export const savePackageTier = async (
  pkg: PackageTier
): Promise<{ success: boolean; error?: string }> => {
  const updatedPkg: PackageTier = {
    ...pkg,
    updated_at: new Date().toISOString(),
  };

  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const pkgPayload = {
        id: updatedPkg.id,
        slug: updatedPkg.slug,
        name: updatedPkg.name.trim(),
        subtitle: updatedPkg.subtitle.trim(),
        description: updatedPkg.description.trim(),
        price_label: updatedPkg.priceLabel.trim(),
        show_price: Boolean(updatedPkg.showPrice),
        status_note: (updatedPkg.statusNote || '').trim(),
        highlighted: Boolean(updatedPkg.highlighted),
        is_published: Boolean(updatedPkg.is_published),
        display_order: updatedPkg.display_order ?? 0,
        updated_at: updatedPkg.updated_at,
      };
      const { error: pkgErr } = await supabase.from('packages').upsert([pkgPayload]);
      if (pkgErr) return { success: false, error: pkgErr.message };

      // Replace child features cleanly for this tier
      const { error: delErr } = await supabase
        .from('package_features')
        .delete()
        .eq('package_id', updatedPkg.id);
      if (delErr) return { success: false, error: delErr.message };
      if (updatedPkg.features.length > 0) {
        const featurePayload = updatedPkg.features.map((f, idx) => ({
          id: f.id || `pf-${updatedPkg.slug}-${Date.now().toString(36)}-${idx}`,
          package_id: updatedPkg.id,
          feature_text: f.featureText.trim(),
          included: Boolean(f.included),
          note: (f.note || '').trim(),
          display_order: idx + 1,
        }));
        const { error: featErr } = await supabase.from('package_features').insert(featurePayload);
        if (featErr) return { success: false, error: featErr.message };
      }

      window.dispatchEvent(new Event('kk_packages_updated'));
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Failed to save package.' };
    }
  }

  const current = getLocalPackages();
  const exists = current.some((p) => p.id === updatedPkg.id);
  const next = exists
    ? current.map((p) => (p.id === updatedPkg.id ? updatedPkg : p))
    : [...current, updatedPkg];
  saveLocalPackages(next);
  return { success: true };
};
