import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import type { PackageFeature, PackageTier } from '../types';

const LOCAL_STORAGE_KEY = 'kk_packages_store_v2';

// Canonical baseline tiers: Silver, Gold, Platinum.
// No prices, sq.ft rates, guarantees, or unverified deliverables are invented.
// Unconfirmed tiers display explicit "Requires Studio Confirmation" status until updated in Admin.
export const defaultPackagesSeed: PackageTier[] = [
  {
    id: 'pkg-silver',
    slug: 'silver',
    name: 'Silver Package',
    subtitle: 'Foundational Design Scope — Confirmation Pending',
    description:
      'Tailored foundational design package. Exact included services, deliverables, and exclusions require confirmation with the studio.',
    priceLabel: 'Custom Quote Upon Consultation',
    showPrice: true,
    statusNote: 'Exact tier scope & deliverables require studio confirmation.',
    highlighted: false,
    is_published: false,
    display_order: 1,
    features: [],
  },
  {
    id: 'pkg-gold',
    slug: 'gold',
    name: 'Gold Package',
    subtitle: 'Comprehensive Design & Supervision — Confirmation Pending',
    description:
      'Extended design and site coordination package. Exact included services, deliverables, and exclusions require confirmation with the studio.',
    priceLabel: 'Custom Quote Upon Consultation',
    showPrice: true,
    statusNote: 'Exact tier scope & deliverables require studio confirmation.',
    highlighted: false,
    is_published: false,
    display_order: 2,
    features: [],
  },
  {
    id: 'pkg-platinum',
    slug: 'platinum',
    name: 'Platinum Package',
    subtitle: 'Full-Scope Turnkey Commission — Confirmation Pending',
    description:
      'Comprehensive turnkey architectural and execution package. Exact included services, deliverables, and exclusions require confirmation with the studio.',
    priceLabel: 'Custom Quote Upon Consultation',
    showPrice: true,
    statusNote: 'Exact tier scope & deliverables require studio confirmation.',
    highlighted: false,
    is_published: false,
    display_order: 3,
    features: [],
  },
];

const mergeWithBaselineTiers = (rows: PackageTier[]): PackageTier[] => {
  const bySlug = new Map<string, PackageTier>();
  rows.forEach((r) => bySlug.set((r.slug || r.id).toLowerCase(), r));

  const merged: PackageTier[] = defaultPackagesSeed.map((base) => {
    const match = bySlug.get(base.slug.toLowerCase()) || rows.find((r) => r.id === base.id);
    if (!match) return base;
    return {
      ...base,
      ...match,
      name: match.name?.trim() || base.name,
      priceLabel: match.priceLabel?.trim() || base.priceLabel,
      features: Array.isArray(match.features) ? match.features : [],
    };
  });

  // Append any custom tiers created beyond Silver/Gold/Platinum
  rows.forEach((r) => {
    const slug = (r.slug || '').toLowerCase();
    if (!['silver', 'gold', 'platinum'].includes(slug)) {
      merged.push(r);
    }
  });

  return merged.sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));
};

const getLocalPackages = (): PackageTier[] => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(defaultPackagesSeed));
      return defaultPackagesSeed;
    }
    const parsed: PackageTier[] = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(defaultPackagesSeed));
      return defaultPackagesSeed;
    }
    return mergeWithBaselineTiers(parsed);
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
      return null;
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
      showPrice: row.show_price ?? true,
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
    return null;
  }
};

export const getPublicPackageTiers = async (): Promise<{
  publishedTiers: PackageTier[];
  displayTiers: PackageTier[];
}> => {
  const remotePublished = await fetchPackagesFromSupabase(true);
  const localAll = getLocalPackages();

  if (remotePublished !== null) {
    // Combine published remote records with any local admin updates if remote has fewer items,
    // while keeping unconfirmed tiers visibly marked as requiring studio confirmation.
    const mergedRemoteWithLocal = mergeWithBaselineTiers(
      remotePublished.length > 0 ? remotePublished : localAll.filter((p) => p.is_published)
    );
    const publishedOnly = mergedRemoteWithLocal.filter((p) => p.is_published);
    return {
      publishedTiers: publishedOnly,
      displayTiers: mergedRemoteWithLocal,
    };
  }

  const publishedOnly = localAll.filter((p) => p.is_published);
  return {
    publishedTiers: publishedOnly,
    displayTiers: localAll,
  };
};

export const getAllPackagesAdmin = async (): Promise<PackageTier[]> => {
  const remoteAll = await fetchPackagesFromSupabase(false);
  if (remoteAll !== null && remoteAll.length > 0) {
    return mergeWithBaselineTiers(remoteAll);
  }
  return getLocalPackages();
};

export const savePackageTier = async (
  pkg: PackageTier
): Promise<{ success: boolean; error?: string }> => {
  const updatedPkg: PackageTier = {
    ...pkg,
    updated_at: new Date().toISOString(),
  };

  // Always update local cache immediately so UI updates and offline persistence remain reliable
  const currentLocal = getLocalPackages();
  const existsLocal = currentLocal.some((p) => p.id === updatedPkg.id);
  const nextLocal = existsLocal
    ? currentLocal.map((p) => (p.id === updatedPkg.id ? updatedPkg : p))
    : [...currentLocal, updatedPkg];
  saveLocalPackages(nextLocal);

  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const pkgPayload = {
        id: updatedPkg.id,
        slug: updatedPkg.slug,
        name: updatedPkg.name.trim(),
        subtitle: updatedPkg.subtitle.trim(),
        description: updatedPkg.description.trim(),
        price_label: updatedPkg.priceLabel.trim() || 'Custom Quote Upon Consultation',
        show_price: Boolean(updatedPkg.showPrice),
        status_note: (updatedPkg.statusNote || '').trim(),
        highlighted: Boolean(updatedPkg.highlighted),
        is_published: Boolean(updatedPkg.is_published),
        display_order: updatedPkg.display_order ?? 0,
        updated_at: updatedPkg.updated_at,
      };
      const { error: pkgErr } = await supabase.from('packages').upsert([pkgPayload]);
      if (pkgErr) {
        return {
          success: false,
          error: `Saved locally, but Supabase sync failed: ${pkgErr.message}`,
        };
      }

      const { error: delErr } = await supabase
        .from('package_features')
        .delete()
        .eq('package_id', updatedPkg.id);
      if (delErr) {
        return {
          success: false,
          error: `Saved package header, but feature sync failed: ${delErr.message}`,
        };
      }

      if (updatedPkg.features.length > 0) {
        const featurePayload = updatedPkg.features
          .filter((f) => f.featureText.trim().length >= 2)
          .map((f, idx) => ({
            id: f.id || `pf-${updatedPkg.slug}-${Date.now().toString(36)}-${idx}`,
            package_id: updatedPkg.id,
            feature_text: f.featureText.trim(),
            included: Boolean(f.included),
            note: (f.note || '').trim(),
            display_order: idx + 1,
          }));
        if (featurePayload.length > 0) {
          const { error: featErr } = await supabase.from('package_features').insert(featurePayload);
          if (featErr) {
            return {
              success: false,
              error: `Saved package header, but feature insert failed: ${featErr.message}`,
            };
          }
        }
      }

      window.dispatchEvent(new Event('kk_packages_updated'));
      return { success: true };
    } catch (err: any) {
      return {
        success: false,
        error: err?.message || 'Saved locally; failed to reach Supabase.',
      };
    }
  }

  return { success: true };
};
