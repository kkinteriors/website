import React from 'react';
import { ArrowDown, ArrowUpRight, Sofa, Bed, Utensils, Building2, Hammer } from 'lucide-react';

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
  onSelectCategory,
}) => {
  const isEntered = entrancePhase === 'entered';
  const isOpening = entrancePhase === 'opening';
  const isAnimated = isEntered || isOpening;

  const roomCategories = [
    { label: 'Living Pavilions', category: 'Living & Dining', icon: Sofa },
    { label: 'Master Suites', category: 'Residential', icon: Bed },
    { label: 'Dining & Culinary', category: 'Living & Dining', icon: Utensils },
    { label: 'Penthouses', category: 'Penthouse', icon: Building2 },
    { label: 'Bespoke Millwork', category: 'Bespoke', icon: Hammer },
  ];

  const handleCategoryClick = (cat: string) => {
    if (onSelectCategory) {
      onSelectCategory(cat);
    } else {
      window.dispatchEvent(new CustomEvent('kk_filter_category', { detail: cat }));
    }
    const projectsElem = document.getElementById('projects');
    if (projectsElem) {
      projectsElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] lg:min-h-screen w-full flex flex-col justify-between pt-28 sm:pt-32 pb-10 px-6 sm:px-10 lg:px-16 bg-[#FAF8F5] text-[#26201C] overflow-hidden"
    >
      {/* Background Subtle Plaster Texture */}
      <div className="absolute inset-0 bg-plaster opacity-60 pointer-events-none" />

      {/* Top Editorial Eyebrow & Studio Metadata */}
      <div
        className={`relative z-10 max-w-7xl w-full mx-auto flex items-center justify-between pb-4 border-b border-[#DCD3C5] transition-all duration-700 ${
          isOpening ? 'delay-300' : ''
        } ${isAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}
      >
        <div className="flex items-center space-x-2.5 text-[11px] sm:text-xs tracking-[0.24em] uppercase font-sans text-[#686F58] font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B46B4E]" />
          <span>Interior Architecture &bull; Residential &amp; Boutique Practice</span>
        </div>
        <div className="hidden sm:block text-[11px] tracking-widest uppercase font-sans text-[#26201C]/60">
          Selected Works &bull; Est. 2024
        </div>
      </div>

      {/* Main Editorial Hero Composition */}
      <div className="relative z-10 max-w-7xl w-full mx-auto my-auto py-8 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Natural Editorial Typography */}
          <div className="lg:col-span-7 space-y-7">
            {/* Tagline Eyebrow (Reference 1 & 2 inspired) */}
            <div
              className={`inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-sans text-[#B46B4E] font-medium transition-all duration-700 ${
                isOpening ? 'delay-400' : ''
              } ${isAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
            >
              <span className="w-6 h-px bg-[#B46B4E]" />
              <span>Quiet Luxury &bull; Architectural Storytelling</span>
            </div>

            {/* Main Statement Headline */}
            <h1
              className={`font-serif text-3xl sm:text-5xl md:text-6xl font-light text-[#26201C] leading-[1.12] tracking-tight transition-all duration-800 ${
                isOpening ? 'delay-500' : ''
              } ${isAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              Spaces shaped for living. Defined by quiet restraint and natural warmth.
            </h1>

            {/* Studio Introduction */}
            <p
              className={`font-sans text-base sm:text-lg text-[#26201C]/80 font-light leading-relaxed max-w-2xl transition-all duration-700 ${
                isOpening ? 'delay-700' : ''
              } ${isAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}
            >
              KK Interiors &amp; Designs crafts bespoke residential sanctuaries where architecture meets daily rituals. Guided by natural light, tactile proportions, and meticulous artisan joinery.
            </p>

            {/* Action CTAs */}
            <div
              className={`flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2 transition-all duration-700 ${
                isOpening ? 'delay-900' : ''
              } ${isAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}
            >
              <button
                type="button"
                onClick={onExploreWork}
                className="group inline-flex items-center justify-center space-x-2.5 px-7 py-3.5 bg-[#26201C] text-[#FAF8F5] text-xs tracking-wider uppercase font-sans font-medium hover:bg-[#B46B4E] transition-all duration-300 shadow-xs focus:outline-none focus:ring-1 focus:ring-[#B46B4E] rounded-xs"
              >
                <span>Explore Selected Works</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#FAF8F5] group-hover:translate-y-0.5 transition-transform" />
              </button>

              <button
                type="button"
                onClick={onDiscussSpace}
                className="group inline-flex items-center justify-center space-x-2.5 px-7 py-3.5 border border-[#26201C]/30 hover:border-[#26201C] bg-white/60 hover:bg-white text-[#26201C] text-xs tracking-wider uppercase font-sans font-medium transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-[#686F58] rounded-xs"
              >
                <span>Schedule Studio Discovery</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#B46B4E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Column: Architectural Photography Vignette */}
          <div
            className={`lg:col-span-5 relative transition-all duration-1000 ${
              isOpening ? 'delay-600' : ''
            } ${isAnimated ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.98]'}`}
          >
            <div className="relative overflow-hidden bg-[#DCD3C5]/40 border border-[#26201C]/10 shadow-[0_12px_40px_rgba(38,32,28,0.06)] rounded-sm">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
                alt="Architectural residential living pavilion with natural oak, linen sofa, and warm morning daylight"
                className="w-full h-[360px] sm:h-[460px] object-cover object-center filter brightness-[0.98] contrast-[1.02] hover:scale-102 transition-transform duration-1000 ease-out"
              />
              <div className="absolute bottom-3 left-3 bg-[#FAF8F5]/92 backdrop-blur-xs px-3 py-1.5 border border-[#26201C]/10 text-[10px] font-sans tracking-widest uppercase text-[#26201C]/85">
                The Living Pavilion &bull; Honed Travertine &amp; White Oak
              </div>
            </div>
            {/* Architectural offset framing */}
            <div className="hidden sm:block absolute -bottom-3 -right-3 w-full h-full border border-[#B46B4E]/25 -z-10 pointer-events-none rounded-sm" />
          </div>
        </div>

        {/* Room Category Exploration Bar (Direct Inspiration from Reference 1 "Decora") */}
        <div
          className={`mt-10 sm:mt-14 pt-8 border-t border-[#DCD3C5]/70 transition-all duration-800 ${
            isOpening ? 'delay-1000' : ''
          } ${isAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <span className="text-[10px] uppercase tracking-[0.22em] font-sans text-[#686F58] font-medium">
              Explore by Space &bull; Room Categories
            </span>
            <span className="hidden sm:inline-block text-[11px] font-serif italic text-[#26201C]/60">
              Select a space to view tailored architectural solutions
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3.5">
            {roomCategories.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleCategoryClick(item.category)}
                  className="flex items-center sm:flex-col justify-center sm:justify-center p-3 sm:py-4 px-3 bg-white/70 hover:bg-white border border-[#DCD3C5] hover:border-[#B46B4E] transition-all duration-300 group text-center space-x-2.5 sm:space-x-0 sm:space-y-2 shadow-2xs rounded-xs"
                >
                  <div className="w-7 h-7 rounded-full bg-[#FAF8F5] border border-[#DCD3C5] flex items-center justify-center text-[#26201C]/75 group-hover:text-[#B46B4E] group-hover:border-[#B46B4E]/40 transition-colors">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-serif sm:text-[13px] text-[#26201C] group-hover:text-[#B46B4E] transition-colors font-normal">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Hero Bottom Bar: Scroll Indicator */}
      <div
        className={`relative z-10 max-w-7xl w-full mx-auto flex items-end justify-between pt-4 border-t border-[#DCD3C5] transition-all duration-700 ${
          isOpening ? 'delay-1100' : ''
        } ${isAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}
      >
        <div className="flex items-center space-x-6 text-xs text-[#26201C]/70 font-sans tracking-wider">
          <div className="hidden sm:flex flex-col">
            <span className="text-[10px] uppercase text-[#686F58] font-medium">Studio Methodology</span>
            <span className="font-serif italic text-sm text-[#26201C]/90">
              Spatial clarity, honest materiality, and daily rhythms
            </span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          type="button"
          onClick={onExploreWork}
          className="flex items-center space-x-2.5 text-xs tracking-wider uppercase text-[#26201C]/70 hover:text-[#B46B4E] transition-colors group focus:outline-none"
          aria-label="Scroll down to studio story and portfolio"
        >
          <span className="text-[10px]">Scroll to explore</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#B46B4E] group-hover:translate-y-0.5 transition-transform" />
        </button>
      </div>
    </section>
  );
};
