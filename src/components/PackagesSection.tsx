import React, { useEffect, useState } from 'react';
import { getPublicPackageTiers } from '../services/packagesService';
import type { PackageTier } from '../types';
import { ArrowUpRight, Check, Info, MinusCircle } from 'lucide-react';

interface PackagesSectionProps {
  onSelectPackage: (packageName: string) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({ onSelectPackage }) => {
  const [tiers, setTiers] = useState<PackageTier[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let mounted = true;
    const loadPackages = async () => {
      try {
        const { displayTiers } = await getPublicPackageTiers();
        if (mounted) {
          setTiers(displayTiers || []);
          setIsLoading(false);
        }
      } catch (err) {
        console.warn('Could not load public package tiers:', err);
        if (mounted) {
          setTiers([]);
          setIsLoading(false);
        }
      }
    };
    loadPackages();
    window.addEventListener('kk_packages_updated', loadPackages);
    return () => {
      mounted = false;
      window.removeEventListener('kk_packages_updated', loadPackages);
    };
  }, []);

  return (
    <section
      id="packages"
      className="py-16 sm:py-24 bg-[#FAF8F5] text-[#29231F] border-t border-b border-[#D8CBB8] relative overflow-hidden"
    >
      <div className="w-full px-6 sm:px-12 lg:px-20 xl:px-24">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 pb-6 border-b border-[#D8CBB8] gap-4">
          <div>
            <div className="flex items-center space-x-2.5 text-xs tracking-[0.2em] uppercase font-sans text-[#72563F] mb-2 font-semibold">
              <span className="w-5 h-px bg-[#72563F]" />
              <span>Section B &bull; Interior Engagement Packages</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#29231F] leading-tight">
              Silver, Gold &amp; Platinum Packages
            </h2>
          </div>

          <p className="font-sans text-sm sm:text-base text-[#29231F]/85 max-w-lg leading-relaxed">
            Compare engagement tiers below. Where exact tier inclusions or square-foot pricing have not yet been finalized in studio records, items are transparently marked as requiring studio confirmation.
          </p>
        </div>

        {/* Loading skeleton or 3-Tier Comparison Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {[1, 2, 3].map((k) => (
              <div
                key={k}
                className="h-96 bg-white/70 border border-[#D8CBB8] animate-pulse rounded-xs"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {tiers.map((tier, idx) => {
              const isConfirmed = Boolean(tier.is_published);
              const isFeatured = Boolean(tier.highlighted);

              const includedServices = tier.features.filter(
                (f) => f.note?.toLowerCase() === 'service'
              );
              const deliverables = tier.features.filter(
                (f) =>
                  f.note?.toLowerCase() === 'deliverable' ||
                  (!f.note && f.included !== false)
              );
              const exclusions = tier.features.filter(
                (f) => f.note?.toLowerCase() === 'exclusion' || f.included === false
              );

              return (
                <article
                  key={tier.id}
                  className={`package-tier-card relative flex flex-col justify-between p-7 sm:p-8 border transition-colors rounded-xs ${
                    isFeatured
                      ? 'bg-white border-2 border-[#72563F] shadow-md'
                      : 'bg-white border-[#D8CBB8] shadow-sm hover:border-[#72563F]'
                  }`}
                >
                  <div className="space-y-5">
                    {/* Tier Header & Confirmation Status */}
                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#D8CBB8]">
                      <span className="font-mono text-sm tracking-wider uppercase text-[#59432F] font-semibold">
                        Tier 0{idx + 1}
                      </span>
                      <span
                        className={`text-[11px] font-mono uppercase tracking-wide px-2.5 py-1 border rounded-xs ${
                          isConfirmed
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                            : 'border-[#A68B62] bg-[#F5F1E9] text-[#59432F]'
                        }`}
                      >
                        {isConfirmed ? 'Studio Confirmed' : 'Requires Studio Confirmation'}
                      </span>
                    </div>

                    {/* Package Name, Subtitle & Price / Custom Quote Status */}
                    <div className="space-y-2">
                      <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#29231F]">
                        {tier.name}
                      </h3>
                      {tier.subtitle && (
                        <p className="text-xs sm:text-sm uppercase tracking-wide font-sans text-[#72563F] font-medium">
                          {tier.subtitle}
                        </p>
                      )}

                      <div className="pt-2">
                        <span className="block text-xs uppercase tracking-wider font-mono text-[#59432F] font-semibold">
                          Pricing Status
                        </span>
                        <p className="text-sm sm:text-base font-mono text-[#59432F] font-semibold mt-1">
                          {tier.showPrice && tier.priceLabel
                            ? tier.priceLabel
                            : 'Custom Quote Upon Consultation'}
                        </p>
                      </div>
                    </div>

                    {/* Short Description */}
                    <p className="text-sm sm:text-base font-sans leading-relaxed text-[#29231F]/85">
                      {tier.description ||
                        'Tailored architectural and interior engagement tier calibrated during initial project consultation.'}
                    </p>

                    {/* Included Services */}
                    <div className="pt-4 border-t border-[#D8CBB8] space-y-2.5">
                      <span className="block text-xs uppercase tracking-wider font-mono text-[#59432F] font-semibold">
                        Included Services
                      </span>
                      {includedServices.length > 0 ? (
                        <ul className="space-y-1.5">
                          {includedServices.map((srv) => (
                            <li
                              key={srv.id}
                              className="flex items-start space-x-2 text-sm text-[#29231F]"
                            >
                              <Check className="w-4 h-4 text-[#72563F] shrink-0 mt-0.5" />
                              <span>{srv.featureText}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm italic text-[#59432F]/80 flex items-center space-x-1.5">
                          <Info className="w-4 h-4 text-[#72563F] shrink-0" />
                          <span>Service scope requires studio confirmation</span>
                        </p>
                      )}
                    </div>

                    {/* Deliverables */}
                    <div className="pt-4 border-t border-[#D8CBB8] space-y-2.5">
                      <span className="block text-xs uppercase tracking-wider font-mono text-[#59432F] font-semibold">
                        Deliverables
                      </span>
                      {deliverables.length > 0 ? (
                        <ul className="space-y-1.5">
                          {deliverables.map((del) => (
                            <li
                              key={del.id}
                              className="flex items-start space-x-2 text-sm text-[#29231F]"
                            >
                              <Check className="w-4 h-4 text-[#72563F] shrink-0 mt-0.5" />
                              <span>{del.featureText}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm italic text-[#59432F]/80 flex items-center space-x-1.5">
                          <Info className="w-4 h-4 text-[#72563F] shrink-0" />
                          <span>Deliverables require studio confirmation</span>
                        </p>
                      )}
                    </div>

                    {/* Scope & Exclusions */}
                    <div className="pt-4 border-t border-[#D8CBB8] space-y-2.5">
                      <span className="block text-xs uppercase tracking-wider font-mono text-[#59432F] font-semibold">
                        Scope &amp; Exclusions
                      </span>
                      {exclusions.length > 0 ? (
                        <ul className="space-y-1.5">
                          {exclusions.map((exc) => (
                            <li
                              key={exc.id}
                              className="flex items-start space-x-2 text-sm text-[#29231F]/90"
                            >
                              <MinusCircle className="w-4 h-4 text-[#72563F] shrink-0 mt-0.5" />
                              <span>{exc.featureText}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm italic text-[#59432F]/80">
                          {tier.statusNote || 'Scope & exclusions verified upon site appraisal'}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Consultation CTA */}
                  <div className="pt-6 mt-6 border-t border-[#D8CBB8]">
                    <button
                      type="button"
                      onClick={() => onSelectPackage(tier.name)}
                      className={`w-full inline-flex items-center justify-center space-x-2 py-4 px-4 text-sm font-sans uppercase tracking-wider font-semibold transition-colors rounded-xs ${
                        isFeatured
                          ? 'bg-[#72563F] text-[#F5F1E9] hover:bg-[#29231F]'
                          : 'bg-[#F5F1E9] border border-[#72563F]/40 text-[#29231F] hover:bg-[#72563F] hover:text-[#F5F1E9]'
                      }`}
                    >
                      <span>Enquire About {tier.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
