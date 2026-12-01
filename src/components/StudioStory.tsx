import React, { useEffect, useState } from 'react';
import { defaultStudioInfo, getStudioInfo } from '../services/studioInfoService';
import type { SiteSettings, StudioInfo } from '../types';

interface StudioStoryProps {
  settings?: SiteSettings;
}

export const StudioStory: React.FC<StudioStoryProps> = ({ settings }) => {
  const [info, setInfo] = useState<StudioInfo>(defaultStudioInfo);

  useEffect(() => {
    let mounted = true;
    const loadInfo = async () => {
      const data = await getStudioInfo();
      if (mounted) setInfo(data);
    };
    loadInfo();
    window.addEventListener('kk_studio_info_updated', loadInfo);
    return () => {
      mounted = false;
      window.removeEventListener('kk_studio_info_updated', loadInfo);
    };
  }, []);

  const studioStats = [
    { number: '10+', label: 'Years of Practice', detail: 'Serving Nashik, Mumbai & Thane' },
    { number: '100+', label: 'Successful Commissions', detail: 'Residential & Commercial' },
    { number: '3', label: 'Service Disciplines', detail: 'Drawings, Supervision & Turnkey' },
    { number: '100%', label: 'Dedicated Execution', detail: 'Integrated Site Supervision' },
  ];

  const coreStrengths = [
    {
      num: '01',
      title: 'Thoughtful Design & Space Planning',
      desc: 'Known for our distinct ability and thoughtful approach in designing, furnishing, and executing residential and commercial spaces tailored to human routines.',
    },
    {
      num: '02',
      title: 'Versatile Multidisciplinary Team',
      desc: 'Our studio brings together dedicated Interior Designers, 3D Visualizers, Contractors, Vendors, Project Managers, and Site Supervisors under single-point accountability.',
    },
    {
      num: '03',
      title: 'Comprehensive Working Documentation',
      desc: 'Precision 2D architectural layouts, realistic 3D visualizations, electrical/plumbing services drawings, and detailed material specification schedules.',
    },
    {
      num: '04',
      title: 'Guaranteed Turnkey Delivery',
      desc: 'Fixed-duration labour contracting, material supply management, quality checks at every milestone, and turnkey handover without hidden delays.',
    },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 bg-[#F5F1E9] text-[#29231F] relative overflow-hidden">
      <span id="philosophy" className="sr-only" aria-hidden="true" />

      {/* Subtle Background Plaster Grain */}
      <div className="absolute inset-0 bg-plaster opacity-60 pointer-events-none" />

      <div className="relative w-full px-6 sm:px-12 lg:px-20 xl:px-24">
        {/* Editorial Eyebrow & Monograph Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-12 border-b border-[#E8DFD1] gap-2">
          <div className="flex items-center space-x-2.5 text-xs tracking-[0.2em] uppercase font-sans text-[#72563F] font-semibold">
            <span className="w-6 h-px bg-[#72563F]" />
            <span>Studio Monograph &bull; About KK Interior Design</span>
          </div>
          <span className="font-mono text-xs text-[#A68B62] tracking-wider uppercase">
            Headquarters: {settings?.address ? 'SK Open Mall, College Road, Nashik' : 'SK Open Mall, College Road, Nashik'}
          </span>
        </div>

        {/* Studio Headline & Lead Statement */}
        <div className="max-w-4xl mb-14 lg:mb-20 space-y-4">
          <span className="text-xs uppercase tracking-[0.24em] font-sans text-[#72563F] font-semibold">
            Distinct Ability &bull; Thoughtful Approach
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-[#29231F] leading-[1.12] tracking-tight">
            {info.headline || 'Over a decade of architectural interior design and turnkey execution.'}
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#29231F]/80 font-light leading-relaxed pt-2">
            {info.introParagraph ||
              'KK Interior Design Studio is a reputed interior design firm based in Nasik District. Over the last 10 years, our studio has built a distinguished name with more than 100 successful residential and commercial projects to its credit, trusted by leading private clients, salon chains, and commercial organizations.'}
          </p>
        </div>

        {/* Full-Width Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-start mb-20">
          {/* Left Column: Real Photography Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 overflow-hidden bg-[#E8DFD1] border border-[#29231F]/10 shadow-[0_16px_50px_rgba(41,35,31,0.08)] rounded-sm">
              <img
                src="/assets/projects/lw-salon-01-styling-overview.jpg"
                alt="Lookwell Salon styling stations designed by KK Interior Design Studio"
                loading="lazy"
                className="w-full h-[440px] sm:h-[560px] object-cover object-center filter brightness-[0.98] contrast-[1.02] hover:scale-101 transition-transform duration-700 ease-out"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-[#F5F1E9]/95 backdrop-blur-md p-4 border border-[#29231F]/10 flex items-center justify-between">
                <div>
                  <p className="font-serif text-sm font-medium text-[#29231F]">Lookwell Salon &bull; Styling Bay</p>
                  <p className="text-[10px] font-sans tracking-wider uppercase text-[#72563F]">Bronze Trim &bull; Acoustic Moss &bull; Integrated Light</p>
                </div>
                <span className="text-[10px] font-mono uppercase text-[#A68B62]">
                  Completed Project
                </span>
              </div>
            </div>

            {/* Inset Second Real Project Vignette */}
            <div className="hidden md:block absolute -bottom-10 -right-6 w-64 h-52 z-20 overflow-hidden border-4 border-[#F5F1E9] shadow-xl bg-[#E8DFD1] rounded-xs">
              <img
                src="/assets/projects/naturitual-02-powermix-wash-bay.jpg"
                alt="Naturitual Atelier custom back-bar by KK Interior Design Studio"
                loading="lazy"
                className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.03]"
              />
              <div className="absolute bottom-2 left-2 right-2 bg-[#29231F]/90 text-[#F5F1E9] text-[9px] uppercase tracking-wider font-sans px-2 py-1 text-center">
                Bespoke Joinery &amp; Back-Bar
              </div>
            </div>
          </div>

          {/* Right Column: Founders & Studio Philosophy */}
          <div className="lg:col-span-6 space-y-8">
            {/* Founders Card */}
            <div className="p-6 sm:p-8 bg-white border border-[#E8DFD1] shadow-2xs rounded-xs space-y-4">
              <span className="text-[10px] uppercase tracking-[0.24em] font-sans text-[#72563F] font-semibold block">
                Principal Leadership
              </span>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E8DFD1]">
                <div>
                  <h3 className="font-serif text-2xl text-[#29231F]">Koyal Garud &amp; Kunal Garud</h3>
                  <p className="text-xs font-sans text-[#72563F] uppercase tracking-wider mt-0.5">
                    Interior Designers &bull; Founders, KK Interior Design Studio
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-8 h-8 rounded-full bg-[#29231F] text-[#F5F1E9] flex items-center justify-center font-serif text-xs italic">
                    KG
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#72563F] text-[#F5F1E9] flex items-center justify-center font-serif text-xs italic">
                    KG
                  </span>
                </div>
              </div>
              <p className="text-sm font-sans text-[#29231F]/80 leading-relaxed font-light">
                &ldquo;We embrace and empower our versatile team to meaningfully change each space. Several leading organizations look to our expertise to design environments that bring about a meaningful change at all levels.&rdquo;
              </p>
            </div>

            {/* Core Pillars List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {coreStrengths.map((item) => (
                <div
                  key={item.num}
                  className="p-5 bg-white/70 border border-[#E8DFD1] rounded-xs space-y-2 hover:border-[#72563F] transition-colors"
                >
                  <span className="font-mono text-xs text-[#A68B62] font-semibold">{item.num}</span>
                  <h4 className="font-serif text-base text-[#29231F] leading-snug">{item.title}</h4>
                  <p className="text-xs font-sans text-[#29231F]/70 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Studio Proven Metrics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-8 sm:p-10 bg-[#29231F] text-[#F5F1E9] rounded-xs shadow-lg">
          {studioStats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <span className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#E8DFD1] font-light block">
                {stat.number}
              </span>
              <p className="font-serif text-base text-[#F5F1E9] font-normal">{stat.label}</p>
              <p className="text-xs font-sans text-[#E8DFD1]/70">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
