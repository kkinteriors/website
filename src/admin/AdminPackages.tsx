import React, { useEffect, useState } from 'react';
import type { PackageFeature, PackageTier } from '../types';
import { ArrowDown, ArrowUp, CheckCircle2, Plus, Save, Trash2 } from 'lucide-react';

interface AdminPackagesProps {
  packages: PackageTier[];
  onSavePackage: (pkg: PackageTier) => Promise<{ success: boolean; error?: string }>;
}

export const AdminPackages: React.FC<AdminPackagesProps> = ({ packages, onSavePackage }) => {
  const [drafts, setDrafts] = useState<PackageTier[]>(packages);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [newFeatureText, setNewFeatureText] = useState<Record<string, string>>({});

  useEffect(() => {
    setDrafts(packages);
  }, [packages]);

  const updateTier = (id: string, patch: Partial<PackageTier>) => {
    setDrafts((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const addFeature = (pkgId: string) => {
    const text = (newFeatureText[pkgId] || '').trim();
    if (!text) return;
    setDrafts((prev) =>
      prev.map((p) => {
        if (p.id !== pkgId) return p;
        const feat: PackageFeature = {
          id: `pf-${p.slug}-${Date.now().toString(36)}`,
          packageId: p.id,
          featureText: text,
          included: true,
          note: '',
          display_order: p.features.length + 1,
        };
        return { ...p, features: [...p.features, feat] };
      })
    );
    setNewFeatureText((prev) => ({ ...prev, [pkgId]: '' }));
  };

  const moveFeature = (pkgId: string, idx: number, dir: -1 | 1) => {
    setDrafts((prev) =>
      prev.map((p) => {
        if (p.id !== pkgId) return p;
        const target = idx + dir;
        if (target < 0 || target >= p.features.length) return p;
        const next = [...p.features];
        const tmp = next[idx];
        next[idx] = next[target];
        next[target] = tmp;
        return {
          ...p,
          features: next.map((f, i) => ({ ...f, display_order: i + 1 })),
        };
      })
    );
  };

  const removeFeature = (pkgId: string, featId: string) => {
    setDrafts((prev) =>
      prev.map((p) =>
        p.id === pkgId ? { ...p, features: p.features.filter((f) => f.id !== featId) } : p
      )
    );
  };

  const handleSaveTier = async (pkg: PackageTier) => {
    setSavingId(pkg.id);
    const res = await onSavePackage(pkg);
    setSavingId(null);
    if (res.success) {
      setSavedId(pkg.id);
      setTimeout(() => setSavedId(null), 3000);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl text-espresso font-light">
          Packages Management — Silver, Gold &amp; Platinum
        </h1>
        <p className="text-xs font-sans text-taupe-dark mt-1">
          Configure package names, deliverables, optional pricing labels, and draft/publish status. Unconfirmed Gold &amp; Platinum tiers remain safely in awaiting-confirmation status until you publish finalized deliverables.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {drafts.map((tier) => (
          <div key={tier.id} className="bg-white border border-espresso/15 p-6 space-y-5 shadow-xs">
            <div className="flex items-center justify-between border-b border-espresso/10 pb-3">
              <span className="font-serif text-2xl text-espresso">{tier.name}</span>
              <span
                className={`text-[10px] font-mono uppercase px-2 py-0.5 ${
                  tier.is_published
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-amber-50 text-amber-800 border border-amber-200'
                }`}
              >
                {tier.is_published ? 'Published' : 'Awaiting Confirmation'}
              </span>
            </div>

            {savedId === tier.id && (
              <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{tier.name} package saved.</span>
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-sans text-taupe-dark mb-1">
                  Package Name
                </label>
                <input
                  type="text"
                  value={tier.name}
                  onChange={(e) => updateTier(tier.id, { name: e.target.value })}
                  className="w-full px-3 py-2 bg-[#FAF8F5] border border-espresso/20 text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-sans text-taupe-dark mb-1">
                  Subtitle / Tier Label
                </label>
                <input
                  type="text"
                  value={tier.subtitle}
                  onChange={(e) => updateTier(tier.id, { subtitle: e.target.value })}
                  className="w-full px-3 py-2 bg-[#FAF8F5] border border-espresso/20 text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-sans text-taupe-dark mb-1">
                  Description / Status Copy
                </label>
                <textarea
                  rows={2}
                  value={tier.description}
                  onChange={(e) => updateTier(tier.id, { description: e.target.value })}
                  className="w-full p-2.5 bg-[#FAF8F5] border border-espresso/20 text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-sans text-taupe-dark mb-1">
                  Pricing Display Label
                </label>
                <input
                  type="text"
                  value={tier.priceLabel}
                  onChange={(e) => updateTier(tier.id, { priceLabel: e.target.value })}
                  placeholder="Custom Quote Upon Consultation"
                  className="w-full px-3 py-2 bg-[#FAF8F5] border border-espresso/20 text-xs"
                />
                <label className="flex items-center space-x-2 text-xs text-espresso mt-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={tier.showPrice}
                    onChange={(e) => updateTier(tier.id, { showPrice: e.target.checked })}
                    className="w-3.5 h-3.5 accent-espresso"
                  />
                  <span>Show price label on public tier card</span>
                </label>
              </div>
            </div>

            {/* Deliverables / Features Editor */}
            <div className="pt-3 border-t border-espresso/10 space-y-3">
              <span className="block text-[11px] uppercase tracking-wider font-sans text-espresso font-medium">
                Package Deliverables ({tier.features.length})
              </span>

              <div className="space-y-2">
                {tier.features.map((feat, idx) => (
                  <div
                    key={feat.id}
                    className="flex items-center space-x-1.5 bg-[#FAF8F5] border border-espresso/15 p-2"
                  >
                    <input
                      type="text"
                      value={feat.featureText}
                      onChange={(e) =>
                        updateTier(tier.id, {
                          features: tier.features.map((f) =>
                            f.id === feat.id ? { ...f, featureText: e.target.value } : f
                          ),
                        })
                      }
                      className="flex-1 bg-transparent text-xs text-espresso focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => moveFeature(tier.id, idx, -1)}
                      disabled={idx === 0}
                      className="p-1 text-taupe-dark disabled:opacity-30"
                      title="Move up"
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveFeature(tier.id, idx, 1)}
                      disabled={idx === tier.features.length - 1}
                      className="p-1 text-taupe-dark disabled:opacity-30"
                      title="Move down"
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeFeature(tier.id, feat.id)}
                      className="p-1 text-red-700"
                      title="Remove item"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={newFeatureText[tier.id] || ''}
                  onChange={(e) =>
                    setNewFeatureText((prev) => ({ ...prev, [tier.id]: e.target.value }))
                  }
                  placeholder="Add deliverable item..."
                  className="flex-1 px-2.5 py-1.5 bg-[#FAF8F5] border border-espresso/20 text-xs"
                />
                <button
                  type="button"
                  onClick={() => addFeature(tier.id)}
                  className="inline-flex items-center space-x-1 px-3 py-1.5 border border-espresso/25 text-xs text-espresso hover:bg-espresso hover:text-ivory"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>

            {/* Publish & Highlight toggles */}
            <div className="pt-3 border-t border-espresso/10 space-y-2">
              <label className="flex items-center space-x-2 text-xs text-espresso cursor-pointer">
                <input
                  type="checkbox"
                  checked={tier.is_published}
                  onChange={(e) =>
                    updateTier(tier.id, {
                      is_published: e.target.checked,
                      statusNote: e.target.checked
                        ? 'Confirmed deliverables'
                        : 'Package details to be announced.',
                    })
                  }
                  className="w-4 h-4 accent-espresso"
                />
                <span className="font-medium">
                  Publish full details publicly (uncheck while awaiting confirmation)
                </span>
              </label>

              <label className="flex items-center space-x-2 text-xs text-espresso cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(tier.highlighted)}
                  onChange={(e) => updateTier(tier.id, { highlighted: e.target.checked })}
                  className="w-4 h-4 accent-espresso"
                />
                <span>Highlight card in dark espresso accent</span>
              </label>
            </div>

            <button
              type="button"
              onClick={() => handleSaveTier(tier)}
              disabled={savingId === tier.id}
              className="w-full inline-flex items-center justify-center space-x-2 py-2.5 bg-espresso text-ivory text-xs uppercase tracking-ultra"
            >
              <Save className="w-3.5 h-3.5 text-brass" />
              <span>{savingId === tier.id ? 'Saving...' : `Save ${tier.name} Tier`}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
