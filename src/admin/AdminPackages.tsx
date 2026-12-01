import React, { useEffect, useState } from 'react';
import type { PackageFeature, PackageTier } from '../types';
import { CheckCircle2, Plus, Save, Trash2, AlertCircle } from 'lucide-react';

interface AdminPackagesProps {
  packages: PackageTier[];
  onSavePackage: (pkg: PackageTier) => Promise<{ success: boolean; error?: string }>;
}

type FeatureSection = 'service' | 'deliverable' | 'exclusion';

export const AdminPackages: React.FC<AdminPackagesProps> = ({ packages, onSavePackage }) => {
  const [drafts, setDrafts] = useState<PackageTier[]>(packages);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<Record<string, string>>({});
  const [newInputs, setNewInputs] = useState<Record<string, string>>({});

  useEffect(() => {
    setDrafts(packages);
  }, [packages]);

  const updateTier = (id: string, patch: Partial<PackageTier>) => {
    setDrafts((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const addItem = (pkgId: string, section: FeatureSection) => {
    const key = `${pkgId}-${section}`;
    const text = (newInputs[key] || '').trim();
    if (!text) return;

    setDrafts((prev) =>
      prev.map((p) => {
        if (p.id !== pkgId) return p;
        const feat: PackageFeature = {
          id: `pf-${p.slug}-${section}-${Date.now().toString(36)}`,
          packageId: p.id,
          featureText: text,
          included: section !== 'exclusion',
          note: section,
          display_order: p.features.length + 1,
        };
        return { ...p, features: [...p.features, feat] };
      })
    );
    setNewInputs((prev) => ({ ...prev, [key]: '' }));
  };

  const removeItem = (pkgId: string, featId: string) => {
    setDrafts((prev) =>
      prev.map((p) =>
        p.id === pkgId ? { ...p, features: p.features.filter((f) => f.id !== featId) } : p
      )
    );
  };

  const updateItemText = (pkgId: string, featId: string, text: string) => {
    setDrafts((prev) =>
      prev.map((p) =>
        p.id === pkgId
          ? {
              ...p,
              features: p.features.map((f) =>
                f.id === featId ? { ...f, featureText: text } : f
              ),
            }
          : p
      )
    );
  };

  const handleSaveTier = async (pkg: PackageTier) => {
    setSavingId(pkg.id);
    setSaveError((prev) => ({ ...prev, [pkg.id]: '' }));
    const res = await onSavePackage(pkg);
    setSavingId(null);
    if (res.success) {
      setSavedId(pkg.id);
      setTimeout(() => setSavedId(null), 3500);
    } else if (res.error) {
      setSaveError((prev) => ({ ...prev, [pkg.id]: res.error || 'Failed to save tier.' }));
    }
  };

  const renderSectionEditor = (
    tier: PackageTier,
    section: FeatureSection,
    label: string,
    placeholder: string
  ) => {
    const items = tier.features.filter((f) => {
      if (section === 'service') return f.note?.toLowerCase() === 'service';
      if (section === 'exclusion')
        return f.note?.toLowerCase() === 'exclusion' || f.included === false;
      return (
        f.note?.toLowerCase() === 'deliverable' || (!f.note && f.included !== false)
      );
    });
    const inputKey = `${tier.id}-${section}`;

    return (
      <div className="pt-3 border-t border-espresso/10 space-y-2">
        <span className="block text-[11px] uppercase tracking-wider font-sans text-espresso font-medium">
          {label} ({items.length})
        </span>

        <div className="space-y-1.5">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center space-x-1.5 bg-[#FAF8F5] border border-espresso/15 px-2.5 py-1.5"
            >
              <input
                type="text"
                value={item.featureText}
                onChange={(e) => updateItemText(tier.id, item.id, e.target.value)}
                className="flex-1 bg-transparent text-xs text-espresso focus:outline-none"
              />
              <button
                type="button"
                onClick={() => removeItem(tier.id, item.id)}
                className="p-1 text-red-700 hover:bg-red-50 rounded-xs"
                title="Remove item"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={newInputs[inputKey] || ''}
            onChange={(e) => setNewInputs((prev) => ({ ...prev, [inputKey]: e.target.value }))}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addItem(tier.id, section);
              }
            }}
            placeholder={placeholder}
            className="flex-1 px-2.5 py-1.5 bg-[#FAF8F5] border border-espresso/20 text-xs"
          />
          <button
            type="button"
            onClick={() => addItem(tier.id, section)}
            className="inline-flex items-center space-x-1 px-3 py-1.5 border border-espresso/25 text-xs text-espresso hover:bg-espresso hover:text-ivory transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl text-espresso font-light">
          Packages Management — Silver, Gold &amp; Platinum
        </h1>
        <p className="text-xs font-sans text-taupe-dark mt-1 max-w-3xl">
          Edit package names, descriptions, pricing / custom-quote status, included services, deliverables, and exclusions. Unconfirmed tiers display a transparent "Requires Studio Confirmation" notice on the public Services page until published.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        {drafts.map((tier) => (
          <div key={tier.id} className="bg-white border border-espresso/15 p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between border-b border-espresso/10 pb-3">
              <span className="font-serif text-2xl text-espresso">{tier.name}</span>
              <span
                className={`text-[10px] font-mono uppercase px-2 py-0.5 ${
                  tier.is_published
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-amber-50 text-amber-800 border border-amber-200'
                }`}
              >
                {tier.is_published ? 'Confirmed & Published' : 'Requires Confirmation'}
              </span>
            </div>

            {savedId === tier.id && (
              <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{tier.name} saved and synchronized with the public website.</span>
              </div>
            )}

            {saveError[tier.id] && (
              <div className="p-2.5 bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start space-x-1.5">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>{saveError[tier.id]}</span>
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
                  Short Description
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
                  Price / Custom-Quote Status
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
                  <span>Display pricing / quote status on public card</span>
                </label>
              </div>
            </div>

            {renderSectionEditor(
              tier,
              'service',
              'Included Services',
              'e.g. Consultancy with Drawings...'
            )}

            {renderSectionEditor(
              tier,
              'deliverable',
              'Deliverables',
              'e.g. 2D Layouts, 3D Visualizations...'
            )}

            {renderSectionEditor(
              tier,
              'exclusion',
              'Scope & Exclusions',
              'e.g. Loose furniture & appliances excluded...'
            )}

            <div className="pt-3 border-t border-espresso/10 space-y-2.5">
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-sans text-taupe-dark mb-1">
                  Confirmation / Status Note
                </label>
                <input
                  type="text"
                  value={tier.statusNote || ''}
                  onChange={(e) => updateTier(tier.id, { statusNote: e.target.value })}
                  placeholder="Exact tier scope requires studio confirmation"
                  className="w-full px-3 py-1.5 bg-[#FAF8F5] border border-espresso/20 text-xs"
                />
              </div>

              <label className="flex items-center space-x-2 text-xs text-espresso cursor-pointer">
                <input
                  type="checkbox"
                  checked={tier.is_published}
                  onChange={(e) =>
                    updateTier(tier.id, {
                      is_published: e.target.checked,
                      statusNote: e.target.checked
                        ? 'Confirmed by studio'
                        : 'Exact tier scope & deliverables require studio confirmation.',
                    })
                  }
                  className="w-4 h-4 accent-espresso"
                />
                <span className="font-medium">Mark as Studio Confirmed (Published)</span>
              </label>

              <label className="flex items-center space-x-2 text-xs text-espresso cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(tier.highlighted)}
                  onChange={(e) => updateTier(tier.id, { highlighted: e.target.checked })}
                  className="w-4 h-4 accent-espresso"
                />
                <span>Highlight tier border</span>
              </label>
            </div>

            <button
              type="button"
              onClick={() => handleSaveTier(tier)}
              disabled={savingId === tier.id}
              className="w-full inline-flex items-center justify-center space-x-2 py-2.5 bg-espresso text-ivory text-xs uppercase tracking-ultra hover:bg-espresso-light transition-colors"
            >
              <Save className="w-3.5 h-3.5 text-brass" />
              <span>{savingId === tier.id ? 'Saving...' : `Save ${tier.name}`}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
