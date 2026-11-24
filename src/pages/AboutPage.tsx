import React from 'react';
import { ArrowUpRight, Sparkles, CheckCircle2 } from 'lucide-react';
import type { SiteSettings } from '../types';

interface AboutPageProps {
  onOpenEnquiry: (prefillType?: string) => void;
  onNavigate: (path: string) => void;
  settings?: SiteSettings;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onOpenEnquiry,
  onNavigate,
}) => {
  const hallmarks = [
    {
      number: '01',
      title: 'Spatial Choreography',
      subtitle: 'Circulation & Proportions',
      description:
        'We design from the inside out. Rooms are sculpted around human circulation, daylight alignment, and natural transitions between collective living and private retreats.',
      highlight: 'Daylight orientation and acoustic calm',
    },
    {
      number: '02',
      title: 'Honest Materiality',
      subtitle: 'Raw Stone & Natural Woods',
      description:
        'Our palette is grounded in authentic, earth-born materials: vein-cut travertine, quarter-sawn European white oak, breathable mineral lime plaster, and textural Belgian linens that patina gracefully with time.',
      highlight: 'Subtle textures with zero artificial veneers',
    },
    {
      number: '03',
      title: 'Artisan Joinery',
      subtitle: 'Millimeter Precision Millwork',
      description:
        'Every door, wall cladding panel, concealed wardrobe, and floating credenza is custom-engineered and handcrafted by master artisans to exacting tolerances.',
      highlight: 'Integrated architectural hardware & hidden storage',
    },
    {
      number: '04',
      title: 'Enduring Restraint',
      subtitle: 'Timeless Architectural Calm',
      description:
        'We reject fleeting commercial trends and artificial ornamentation. Our spaces possess a serene stillness, allowing the architecture and daily life of the inhabitants to take center stage.',
      highlight: 'Timeless compositions designed to endure decades',
    },
  ];

  const studioPrinciples = [
    {
      title: 'Client Privacy & Confidentiality',
      desc: 'All private residential floorplans, client identities, and site locations remain strictly confidential.',
    },
    {
      title: 'Transparent Project Accounting',
      desc: 'Detailed itemized bills of quantities, certified material invoices, and transparent site contractor coordination.',
    },
    {
      title: 'Turnkey Architectural Rigour',
      desc: 'We oversee every milestone from initial demolition to white-glove art installation and final handover.',
    },
    {
      title: 'Artisan & Craft Preservation',
      desc: 'We collaborate with heritage stonemasons, master joiners, and bronze smiths to create one-of-a-kind bespoke details.',
    },
  ];

  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-[#FAF8F5] text-[#26201C] min-h-screen">
      {/* Background Subtle Plaster Texture */}
      <div className="absolute inset-0 bg-plaster opacity-60 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Page Breadcrumb / Eyebrow */}
        <div className="flex items-center space-x-2.5 text-xs tracking-[0.24em] uppercase font-sans text-[#686F58] mb-6 pb-4 border-b border-[#DCD3C5]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B46B4E]" />
          <span>Atelier Overview &bull; Studio Philosophy</span>
        </div>

        {/* Hero Headline & Intro */}
        <div className="max-w-4xl space-y-6 mb-14 sm:mb-20">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#26201C] leading-[1.12] tracking-tight">
            We believe an interior should not merely impress the eye, but bring enduring calm to daily living.
          </h1>
          <p className="font-sans text-base sm:text-lg text-[#26201C]/80 font-light leading-relaxed max-w-3xl">
            KK Interiors &amp; Designs is a bespoke interior architecture and design atelier. We synthesize quiet luxury, tactile material honesty, and architectural precision to create deeply personal residential environments.
          </p>
        </div>

        {/* Large Editorial Photography Spread (Reference 2 style) */}
        <div className="relative mb-24 overflow-hidden rounded-sm border border-[#26201C]/10 shadow-[0_16px_50px_rgba(38,32,28,0.08)] bg-[#DCD3C5]/30">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85"
            alt="Warm architectural living pavilion with linen sofa, natural oak slats, and honed travertine floors"
            className="w-full h-[400px] sm:h-[580px] lg:h-[680px] object-cover object-center filter brightness-[0.98] contrast-[1.02]"
          />
          <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-[#FAF8F5]/92 backdrop-blur-xs px-4 py-2 border border-[#26201C]/10 text-xs font-sans tracking-widest uppercase text-[#26201C]">
            Private Living Pavilion &bull; Honed Travertine &amp; Natural Light
          </div>
        </div>

        {/* Studio Architectural Manifesto: Two-Column Diptych */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24 pb-20 border-b border-[#DCD3C5]">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#B46B4E] font-medium block">
              Architectural Manifesto
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#26201C] leading-snug">
              Quiet Luxury is not about excess. It is the art of restraint.
            </h2>
            <div className="pt-4 flex items-center space-x-3 text-xs tracking-wider uppercase font-sans text-[#686F58]">
              <span className="w-8 h-px bg-[#B46B4E]" />
              <span>Founded on craftsmanship</span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 text-[#26201C]/80 font-sans font-light text-base leading-relaxed">
            <p>
              In a world crowded with disposable decor trends and fast aesthetics, KK Interiors &amp; Designs approaches interior architecture as a lasting investment in how our clients experience everyday life.
            </p>
            <p>
              We start by understanding the choreography of the home: the way morning sunlight falls across the breakfast table, how acoustic privacy is protected in the master suite, and how bespoke millwork conceals modern technology without sacrificing warmth.
            </p>
            <p>
              Our commissions encompass everything from full structural space re-engineering and interior architecture to bespoke artisan joinery, custom monumental doors, and turnkey execution.
            </p>
          </div>
        </div>

        {/* The 4 Architectural Hallmarks (Reference 2 Numbered Grid) */}
        <div className="mb-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-4 border-b border-[#DCD3C5]">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#686F58] font-medium block mb-2">
                Core Tenets &bull; 01 — 04
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#26201C]">
                The Pillars of Our Design Practice
              </h2>
            </div>
            <span className="text-xs font-mono text-[#686F58] mt-2 sm:mt-0">
              KK / ATELIER / STANDARDS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {hallmarks.map((item) => (
              <div
                key={item.number}
                className="bg-white/70 border border-[#DCD3C5] p-8 sm:p-10 hover:border-[#B46B4E] transition-all duration-300 rounded-xs shadow-xs space-y-4 group"
              >
                <div className="flex items-center justify-between pb-3 border-b border-[#DCD3C5]/60">
                  <span className="font-mono text-2xl font-light text-[#B46B4E]">
                    {item.number}
                  </span>
                  <span className="text-[10px] tracking-widest uppercase font-sans text-[#686F58]">
                    {item.subtitle}
                  </span>
                </div>

                <h3 className="font-serif text-2xl text-[#26201C] group-hover:text-[#B46B4E] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#26201C]/75 font-sans font-light leading-relaxed">
                  {item.description}
                </p>

                <div className="pt-2 flex items-center space-x-2 text-[11px] font-sans font-medium text-[#686F58]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B46B4E]" />
                  <span>{item.highlight}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Studio Commitments & Values */}
        <div className="mb-24 p-8 sm:p-12 bg-[#F4EFE6] border border-[#DCD3C5] rounded-xs">
          <div className="max-w-3xl mb-10">
            <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#686F58] font-medium block mb-2">
              Studio Principles
            </span>
            <h2 className="font-serif text-3xl text-[#26201C] font-light">
              How We Protect Your Vision &amp; Commission
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {studioPrinciples.map((item, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#B46B4E] shrink-0" />
                  <h4 className="font-serif text-lg text-[#26201C]">{item.title}</h4>
                </div>
                <p className="text-xs sm:text-sm text-[#26201C]/70 font-sans font-light leading-relaxed pl-6.5">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action Banner */}
        <div className="relative overflow-hidden bg-[#1F1B18] text-[#FAF8F5] p-10 sm:p-14 rounded-xs border border-[#FAF8F5]/10 shadow-lg text-center space-y-6">
          <span className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.22em] font-sans text-[#BAA27E] font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#B46B4E]" />
            <span>Start a Dialogue</span>
          </span>

          <h3 className="font-serif text-3xl sm:text-4xl font-light text-white max-w-2xl mx-auto leading-snug">
            Ready to design a home shaped around the way you live?
          </h3>

          <p className="text-xs sm:text-sm text-[#FAF8F5]/70 font-sans font-light max-w-xl mx-auto leading-relaxed">
            Schedule an initial discovery conversation with our atelier team to discuss your property, design vision, and architectural possibilities.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenEnquiry('About Studio Consultation')}
              className="px-8 py-3.5 bg-[#B46B4E] hover:bg-white text-white hover:text-[#1F1B18] text-xs uppercase tracking-widest font-sans font-medium transition-all duration-300 rounded-xs shadow-xs flex items-center space-x-2"
            >
              <span>Schedule Discovery Session</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/portfolio')}
              className="px-7 py-3.5 border border-[#FAF8F5]/25 hover:border-white text-white text-xs uppercase tracking-wider font-sans font-medium transition-colors"
            >
              Explore Portfolio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
