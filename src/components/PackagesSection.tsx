import React, { useEffect, useState } from 'react';
import { getPublicPackageTiers } from '../services/packagesService';
import type { PackageTier } from '../types';
import { ArrowUpRight, Check } from 'lucide-react';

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
        const { publishedTiers } = await getPublicPackageTiers();
        if (mounted) {
          setTiers(publishedTiers || []);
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
    <section id="packages" className="py-24 sm:py-32 bg-[#FAF8F5] text-[#26201C] border-t border-[#DCD3C5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-6 border-b border-[#DCD3C5]">
          <div>
            <div className="flex items-center space-x-2.5 text-xs tracking-[0.2em] uppercase font-sans text-[#686F58] mb-3 font-medium">
              <span className="w-5 h-px bg-[#B46B4E]" />
              <span>Section 06 &bull; Engagement Tiers</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#26201C] leading-tight">
              Design Engagements &amp; Scopes
            </h2>
          </div>

          <p className="mt-4 md:mt-0 font-sans text-xs sm:text-sm text-[#26201C]/75 max-w-md font-light leading-relaxed">
            Structured scope tiers engineered for transparency from day one. Every engagement is calibrated to your spatial scale during initial consultation.
          </p>
        </div>

        {/* CASE 1: NO PUBLISHED TIERS (UNDERSTATED DRAFTS STATE) */}
        {!isLoading && tiers.length === 0 ? (
          <div className="my-10 py-16 px-6 sm:px-14 border border-[#DCD3C5] bg-white/70 text-center max-w-3xl mx-auto space-y-6 shadow-xs rounded-xs">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#DCD3C5] text-[#B46B4E] mx-auto bg-[#FAF8F5]">
              <span className="font-serif italic text-lg">&sect;</span>
            </div>
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#686F58] font-medium">
                Engagement &bull; Scopes
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#26201C] font-normal">
                Bespoke Design Engagements
              </h3>
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#26201C]/75 font-light leading-relaxed max-w-xl mx-auto">
              Every commission is evaluated individually to align with your architectural scale, timeline, and material program. Contact the atelier for a tailored engagement proposal.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#contact"
                className="inline-block px-7 py-3 bg-[#26201C] text-[#FAF8F5] text-xs uppercase tracking-widest font-sans hover:bg-[#B46B4E] transition-all duration-300 rounded-xs shadow-xs"
              >
                Request Custom Proposal
              </a>
            </div>
          </div>
        ) : (
          /* CASE 2: CONFIRMED PUBLISHED TIERS */
          <div
            className={`grid gap-7 items-stretch ${
              tiers.length === 1
                ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto'
                : tiers.length === 2
                ? 'grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 md:grid-cols-3'
            }`}
          >
            {tiers.map((tier, idx) => {
              const isFeatured = tier.highlighted;

              return (
                <article
                  key={tier.id}
                  className={`flex flex-col justify-between p-7 sm:p-8 border transition-all duration-300 rounded-xs ${
                    isFeatured
                      ? 'bg-white border-2 border-[#B46B4E] shadow-md ring-1 ring-[#B46B4E]/30'
                      : 'bg-white/70 border-[#DCD3C5] hover:border-[#26201C]/40 shadow-xs'
                  }`}
                >
                  <div className="space-y-5">
                    {/* Top Badge & Tier Index */}
                    <div className="flex items-center justify-between pb-4 border-b border-[#DCD3C5]">
                      <span className="font-mono text-xs tracking-wider uppercase text-[#B46B4E] font-semibold">
                        Tier 0{idx + 1}
                      </span>
                      <span className="text-[10px] font-sans uppercase tracking-wider px-2 py-0.5 border border-[#B46B4E]/30 text-[#B46B4E] bg-[#B46B4E]/10 rounded-2xs">
                        Available
                      </span>
                    </div>

                    {/* Tier Name & Subtitle */}
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#26201C]">
                        {tier.name}
                      </h3>
                      {tier.subtitle && (
                        <p className="text-xs uppercase tracking-wider font-sans mt-0.5 text-[#686F58]">
                          {tier.subtitle}
                        </p>
                      )}
                      {tier.showPrice && tier.priceLabel && (
                        <p className="mt-3 text-sm font-mono text-[#B46B4E]">
                          {tier.priceLabel}
                        </p>
                      )}
                    </div>

                    {/* Description & Features */}
                    <div className="space-y-4">
                      {tier.description && (
                        <p className="text-xs sm:text-sm font-sans font-light leading-relaxed text-[#26201C]/80">
                          {tier.description}
                        </p>
                      )}

                      {tier.features.length > 0 && (
                        <div className="pt-3 border-t border-[#DCD3C5] space-y-2">
                          <span className="block text-[10px] uppercase tracking-wider font-sans text-[#686F58] font-medium">
                            Confirmed Inclusions
                          </span>
                          <ul className="space-y-2">
                            {tier.features.map((feat) => (
                              <li key={feat.id} className="flex items-start space-x-2 text-xs sm:text-sm">
                                <Check
                                  className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                                    feat.included ? 'text-[#B46B4E]' : 'opacity-30'
                                  }`}
                                />
                                <span className="text-[#26201C]/90 font-light">
                                  {feat.featureText}
                                  {feat.note && (
                                    <span className="block text-[10px] text-[#26201C]/60 mt-0.5">
                                      {feat.note}
                                    </span>
                                  )}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Package CTA */}
                  <div className="pt-6 mt-6 border-t border-[#DCD3C5]">
                    <button
                      type="button"
                      onClick={() => onSelectPackage(`${tier.name} Package Inquiry`)}
                      className={`w-full inline-flex items-center justify-center space-x-2 py-3 px-4 text-xs font-sans uppercase tracking-wider transition-all duration-300 rounded-xs ${
                        isFeatured
                          ? 'bg-[#26201C] text-[#FAF8F5] hover:bg-[#B46B4E] font-medium shadow-xs'
                          : 'border border-[#26201C]/30 text-[#26201C] hover:bg-[#26201C] hover:text-[#FAF8F5]'
                      }`}
                    >
                      <span>Discuss Requirements</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}

            {/* Custom Scope Card for Higher-Tier Scopes */}
            {tiers.length === 1 && (
              <article className="flex flex-col justify-between p-7 sm:p-8 border border-[#DCD3C5] bg-[#F4EFE6]/60 shadow-xs rounded-xs">
                <div className="space-y-5">
                  <div className="flex items-center justify-between pb-4 border-b border-[#DCD3C5]">
                    <span className="font-mono text-xs tracking-wider uppercase text-[#686F58] font-semibold">
                      Custom Scopes
                    </span>
                    <span className="text-[10px] font-sans uppercase tracking-wider px-2 py-0.5 border border-[#26201C]/20 text-[#26201C]/70 bg-white/60">
                      Bespoke
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#26201C]">
                      Turnkey &amp; Architecture
                    </h3>
                    <p className="text-xs uppercase tracking-wider font-sans mt-0.5 text-[#686F58]">
                      Full Residence &bull; Villa &bull; Penthouse
                    </p>
                    <p className="mt-3 text-sm font-mono text-[#B46B4E]">
                      Custom Quote Upon Consultation
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm font-sans font-light leading-relaxed text-[#26201C]/80">
                    Comprehensive spatial masterplanning, architectural lighting schedules, bespoke millwork detailing, material procurement, and turnkey execution supervision.
                  </p>

                  <div className="pt-3 border-t border-[#DCD3C5] space-y-2">
                    <span className="block text-[10px] uppercase tracking-wider font-sans text-[#686F58] font-medium">
                      Engagement Highlights
                    </span>
                    <ul className="space-y-2">
                      <li className="flex items-start space-x-2 text-xs sm:text-sm">
                        <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#B46B4E]" />
                        <span className="text-[#26201C]/90 font-light">Full turnkey interior execution &amp; site management</span>
                      </li>
                      <li className="flex items-start space-x-2 text-xs sm:text-sm">
                        <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#B46B4E]" />
                        <span className="text-[#26201C]/90 font-light">Bespoke furniture &amp; signature entrance woodwork</span>
                      </li>
                      <li className="flex items-start space-x-2 text-xs sm:text-sm">
                        <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#B46B4E]" />
                        <span className="text-[#26201C]/90 font-light">Curated material schedules &amp; artisanal stone joinery</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#DCD3C5]">
                  <button
                    type="button"
                    onClick={() => onSelectPackage('Custom Turnkey Architecture Inquiry')}
                    className="w-full inline-flex items-center justify-center space-x-2 py-3 px-4 bg-[#26201C] text-[#FAF8F5] text-xs font-sans uppercase tracking-wider hover:bg-[#B46B4E] font-medium transition-all duration-300 rounded-xs shadow-xs"
                  >
                    <span>Request Tailored Proposal</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            )}
          </div>
        )}

        {/* Special Offer / Atelier Spatial Discovery Banner (Direct Inspiration from Reference 1 "Decora") */}
        <div className="mt-16 bg-gradient-to-r from-[#B46B4E] via-[#A65E42] to-[#8C4B33] text-[#FAF8F5] p-8 sm:p-12 rounded-sm relative overflow-hidden shadow-xl border border-[#B46B4E]">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.24em] font-sans text-[#FAF8F5]/90 font-medium">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <span>Special Studio Offering &bull; Limited Monthly Slots</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-white leading-tight">
                Begin with a 45-Minute Spatial Discovery Consultation
              </h3>
              <p className="text-xs sm:text-sm text-[#FAF8F5]/85 font-light leading-relaxed font-sans max-w-xl">
                Review your floor plans, explore our tactile stone and timber samples, and evaluate structural feasibility with our studio directors before commencing your project.
              </p>
            </div>
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onSelectPackage('Complimentary Spatial Discovery Consultation')}
                className="inline-flex items-center space-x-2 px-7 py-3.5 bg-[#FAF8F5] text-[#26201C] hover:bg-[#26201C] hover:text-[#FAF8F5] text-xs uppercase tracking-wider font-sans font-medium transition-all duration-300 shadow-md rounded-xs group"
              >
                <span>Reserve Consultation Slot</span>
                <ArrowUpRight className="w-4 h-4 text-[#B46B4E] group-hover:text-white transition-colors" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
