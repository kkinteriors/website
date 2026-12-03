import React from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';

interface HeroSectionProps {
  onExploreWork: () => void;
  onDiscussSpace: () => void;
  entrancePhase?: 'idle' | 'opening' | 'entered';
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWork,
  onDiscussSpace,
  entrancePhase = 'entered',
}) => {
  const isAnimated = entrancePhase !== 'idle';

  return (
    <section
      id="hero"
      className="relative flex min-h-svh w-full flex-col justify-between overflow-hidden bg-[#211C18] px-6 pb-7 pt-28 text-[#F5F1E9] sm:px-12 sm:pb-10 sm:pt-32 lg:px-20 xl:px-24"
    >
      <img
        src="/assets/kk-opening-end.jpg?v=2"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(24,20,16,0.78)_0%,rgba(24,20,16,0.44)_55%,rgba(24,20,16,0.16)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(24,20,16,0.72)_0%,transparent_38%,rgba(24,20,16,0.36)_100%)]" />

      <div
        className={`relative z-10 flex w-full flex-wrap items-center justify-between gap-y-2 border-b border-white/30 pb-4 transition-all duration-700 ${
          isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        }`}
      >
        <div className="flex items-center gap-2.5 text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-white/90 sm:text-[12px] sm:leading-5">
          <span className="h-2 w-2 rounded-full bg-[#D9BA8A]" />
          <span>KK Interior Design Studio · Koyal Garud &amp; Kunal Garud</span>
        </div>
        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/75 sm:text-[11px]">
          10+ years practice · 100+ completed projects
        </div>
      </div>

      <div
        className={`relative z-10 my-auto w-full max-w-5xl py-14 transition-all duration-1000 ${
          isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <div className="translate-y-2 lg:-translate-y-6">
          <div className="mb-5 inline-flex items-center gap-2.5 text-[12px] leading-5 font-sans font-semibold uppercase tracking-[0.22em] text-[#E8D0A7]">
            <span className="h-px w-8 bg-[#E8D0A7]" />
            Residential &amp; commercial interiors
          </div>
          <h1 className="max-w-4xl font-serif text-5xl font-light leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-8xl">
            Spaces made
            <br />
            <span className="italic text-[#E8D0A7]">to feel like home.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[14px] font-sans font-light leading-relaxed text-white/85 sm:text-[16px]">
            Thoughtfully planned interiors, crafted with natural warmth and built around the way
            you live, work, and gather.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onExploreWork}
              className="group inline-flex min-h-12 items-center justify-center gap-2.5 bg-[#F5F1E9] px-6 text-[12px] leading-5 font-sans font-semibold uppercase tracking-[0.14em] text-[#29231F] transition-colors hover:bg-white"
            >
              Explore projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={onDiscussSpace}
              className="group inline-flex min-h-12 items-center justify-center gap-2.5 border border-white/55 bg-black/10 px-6 text-[12px] leading-5 font-sans font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/15"
            >
              Book a consultation
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex w-full flex-wrap items-end justify-between gap-5 border-t border-white/30 pt-4 text-[12px] leading-5 font-sans text-white/80">
        <div>
          <span className="mr-2 text-[10px] font-semibold uppercase tracking-wider text-[#E8D0A7]">
            Studio:
          </span>
          <span>Nashik · Kalyan · Thane · Mumbai</span>
        </div>
        <button
          type="button"
          onClick={onExploreWork}
          className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:text-[#E8D0A7]"
        >
          Scroll to selected projects
          <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
        </button>
        <span className="font-mono text-[10px] uppercase tracking-wider text-white/70">
          13 profile commissions · Maharashtra
        </span>
      </div>
    </section>
  );
};
