import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface HeroSectionProps {
  onExploreWork: () => void;
  onDiscussSpace: () => void;
  entrancePhase?: 'idle' | 'opening' | 'entered';
  onSelectCategory?: (cat: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWork,
  onDiscussSpace,
  entrancePhase = 'entered',
}) => {
  const isEntered = entrancePhase === 'entered';
  const isOpening = entrancePhase === 'opening';
  const isAnimated = isEntered || isOpening;

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-20px)] w-full flex flex-col justify-between pt-24 sm:pt-28 pb-10 px-6 sm:px-12 lg:px-20 xl:px-24 bg-[#F5F1E9] text-[#29231F] overflow-hidden"
    >
      {/* Background Subtle Plaster Grain */}
      <div className="absolute inset-0 bg-plaster opacity-60 pointer-events-none" />

      {/* Top Editorial Credential Bar */}
      <div
        className={`relative z-10 w-full flex flex-wrap items-center justify-between gap-y-2 pb-4 border-b border-[#E8DFD1] transition-opacity duration-500 ${
          isAnimated ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="flex items-center space-x-2.5 text-[11px] sm:text-xs tracking-[0.2em] uppercase font-sans text-[#72563F] font-medium">
          <span className="w-2 h-2 rounded-full bg-[#A68B62]" />
          <span>KK Interior Design Studio &bull; Koyal Garud &amp; Kunal Garud</span>
        </div>
        <div className="text-[11px] font-sans tracking-[0.16em] uppercase text-[#29231F]/70 font-mono">
          10+ Years Practice &bull; 100+ Completed Projects
        </div>
      </div>

      {/* Main Architectural Hero Grid */}
      <div className="relative z-10 w-full my-auto py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Column: Studio Statement & Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2.5 text-xs uppercase tracking-[0.22em] font-sans text-[#72563F] font-semibold">
              <span className="w-8 h-px bg-[#72563F]" />
              <span>Residential &amp; Commercial Architecture</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#29231F] leading-[1.09] tracking-tight">
              Thoughtful spaces for living and working. Built with precision and natural warmth.
            </h1>

            <p className="font-sans text-sm sm:text-base text-[#29231F]/80 font-light leading-relaxed max-w-2xl">
              Based in Nashik District, KK Interior Design Studio brings together interior designers, 3D visualizers, contractors, project managers, and site supervisors to design, furnish, and execute residential and commercial interiors across Maharashtra.
            </p>

            {/* Primary CTAs positioned comfortably above fold */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={onExploreWork}
                className="group inline-flex items-center justify-center space-x-2.5 px-6 xl:px-7 py-3.5 bg-[#72563F] text-[#F5F1E9] text-xs tracking-[0.14em] uppercase font-sans font-semibold hover:bg-[#29231F] transition-colors rounded-xs whitespace-nowrap"
              >
                <span>Explore 3D Museum Portfolio</span>
                <ArrowRight className="w-4 h-4 text-[#E8DFD1] shrink-0 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={onDiscussSpace}
                className="group inline-flex items-center justify-center space-x-2.5 px-6 xl:px-7 py-3.5 border border-[#72563F]/50 hover:border-[#29231F] bg-white/80 hover:bg-white text-[#29231F] text-xs tracking-[0.14em] uppercase font-sans font-medium transition-colors rounded-xs whitespace-nowrap"
              >
                <span>Book Studio Consultation</span>
                <ArrowUpRight className="w-4 h-4 text-[#72563F] shrink-0" />
              </button>
            </div>
          </div>

          {/* Right Column: Authentic Executed Interior Photograph */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-[#29231F]/80 p-3 rounded-[2px] shadow-md">
              <div className="bg-[#FAF8F5] p-2 border border-[#E8DFD1]">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#ECE6DA]">
                  <img
                    src="/assets/projects/lw-salon-12-reception-and-logo.jpg"
                    alt="Lookwell Salon reception interior executed by KK Interior Design Studio in Kalyan"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
              <div className="pt-3 px-1 flex items-center justify-between text-xs">
                <div>
                  <p className="font-serif text-sm text-[#29231F] font-medium">
                    Lookwell Salon — Kalyan
                  </p>
                  <p className="text-[11px] font-sans text-[#72563F]">
                    Kalyan, Thane &bull; Commercial Execution
                  </p>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#A68B62]">
                  Official Commission
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Bottom Address Strip */}
      <div className="relative z-10 w-full flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E8DFD1] text-xs text-[#29231F]/75 font-sans">
        <div>
          <span className="text-[10px] uppercase text-[#72563F] font-semibold tracking-wider mr-2">
            Studio Office:
          </span>
          <span>15, 2nd Floor, SK Open Mall, Near BYK Signal, College Road, Nashik</span>
        </div>
        <span className="font-mono text-[11px] text-[#72563F]">
          13 Profile Commissions &bull; 5 Residential &amp; 8 Commercial
        </span>
      </div>
    </section>
  );
};
