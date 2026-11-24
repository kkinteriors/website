import React, { useEffect, useState } from 'react';
import { defaultStudioInfo, getStudioInfo } from '../services/studioInfoService';
import { getConfiguredSocialLinks } from './SocialIcons';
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

  const socialLinks = settings ? getConfiguredSocialLinks(settings) : [];

  const studioHallmarks = [
    {
      num: '01',
      title: 'Spatial Clarity',
      desc: 'Layouts choreographed for natural circulation, daylight, and unforced architectural transitions.',
    },
    {
      num: '02',
      title: 'Honest Materiality',
      desc: 'Vein-cut travertine, quarter-sawn white oak, mineral lime plaster, and textural Belgian linens.',
    },
    {
      num: '03',
      title: 'Artisan Joinery',
      desc: 'Custom architectural doors, bespoke cabinetry, and concealed storage crafted to millimeter precision.',
    },
    {
      num: '04',
      title: 'Quiet Restraint',
      desc: 'Interiors stripped of superfluous noise, designed to cultivate lasting peace and effortless living.',
    },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 bg-[#FAF8F5] text-[#26201C] relative overflow-hidden">
      <span id="philosophy" className="sr-only" aria-hidden="true" />

      {/* Background Plaster Texture */}
      <div className="absolute inset-0 bg-plaster opacity-60 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Editorial Eyebrow & Numbered Index */}
        <div className="flex items-center justify-between pb-5 mb-12 sm:mb-16 border-b border-[#DCD3C5]">
          <div className="flex items-center space-x-2.5 text-xs tracking-[0.2em] uppercase font-sans text-[#686F58] font-medium">
            <span className="w-5 h-px bg-[#B46B4E]" />
            <span>Section 01 &bull; Studio Story &amp; Philosophy</span>
          </div>
          <span className="font-mono text-xs text-[#686F58] tracking-wider">
            KK / ARCHITECTURAL / MONOGRAPH
          </span>
        </div>

        {/* Section Headline */}
        <div className="max-w-3xl mb-12 md:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-[#26201C] leading-[1.15] tracking-tight">
            {info.headline || 'Creating authentic, enduring spaces shaped around the way people live.'}
          </h2>
        </div>

        {/* Asymmetrical Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Architectural Photography Spread with Arched Element (Ref 1 homage) */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 overflow-hidden bg-[#DCD3C5]/40 border border-[#26201C]/10 shadow-[0_10px_35px_rgba(38,32,28,0.06)] rounded-sm">
              <img
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85"
                alt="Tactile architectural interior space with plaster walls, warm lighting, and sculptural oak seating"
                loading="lazy"
                className="w-full h-[400px] sm:h-[520px] object-cover object-center filter brightness-[0.98] contrast-[1.02] hover:scale-101 transition-transform duration-700 ease-out"
              />
              <div className="absolute bottom-3 left-3 z-20 text-[10px] tracking-wider uppercase font-sans text-[#26201C]/85 bg-[#FAF8F5]/92 backdrop-blur-xs px-2.5 py-1 border border-[#26201C]/10">
                Architectural Wall Plaster &amp; Solid Oak
              </div>
            </div>

            {/* Inset Arched Architectural Vignette (Inspired by Reference 1's Arched Niche) */}
            <div className="hidden sm:block absolute -bottom-8 -right-4 w-52 h-64 z-20 overflow-hidden border-4 border-[#FAF8F5] shadow-lg bg-[#DCD3C5]/40 rounded-t-full">
              <img
                src="https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=800&q=85"
                alt="Honed travertine plinth and raw sculptural ceramic vessel"
                loading="lazy"
                className="w-full h-full object-cover filter brightness-[0.98] contrast-[1.03]"
              />
              <div className="absolute bottom-2 left-2 right-2 text-center z-20 text-[9px] tracking-wider uppercase font-sans text-[#26201C]/90 bg-[#FAF8F5]/92 py-0.5 border border-[#26201C]/10">
                Roman Travertine Plinth
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Essay & Numbered Discipline Hallmarks (Ref 2 homage) */}
          <div className="lg:col-span-6 lg:pl-4 flex flex-col justify-between space-y-8">
            <div className="space-y-4 text-base text-[#26201C]/80 font-sans font-light leading-relaxed">
              <p className="text-xl sm:text-2xl font-serif text-[#26201C] leading-snug font-normal">
                {info.introParagraph ||
                  'We approach interior architecture as the quiet art of spatial choreography. Every home begins with how daylight enters, how materials touch the hand, and how rooms connect.'}
              </p>

              <p>
                {info.philosophyText ||
                  'Rather than imposing fleeting design trends or artificial luxury, KK Interiors & Designs focuses on proportion, honest material finishes, and precision joinery that develop depth and character over time.'}
              </p>
            </div>

            {/* 4 Numbered Hallmarks (Reference 2 signature layout) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#DCD3C5]">
              {studioHallmarks.map((h) => (
                <div key={h.num} className="p-4 bg-white/70 border border-[#DCD3C5] rounded-xs space-y-1.5">
                  <span className="font-mono text-xs text-[#B46B4E] font-medium">{h.num}</span>
                  <h3 className="font-serif text-base text-[#26201C] font-normal">{h.title}</h3>
                  <p className="text-xs text-[#26201C]/70 font-sans font-light leading-relaxed">
                    {h.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Approach and Commitment Detail */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-5 border-y border-[#DCD3C5]">
              <div>
                <h4 className="text-[11px] uppercase tracking-wider font-sans text-[#686F58] font-medium mb-1.5">
                  Design Approach
                </h4>
                <p className="text-xs sm:text-sm text-[#26201C]/75 leading-relaxed font-sans font-light">
                  {info.approachText ||
                    'Comprehensive spatial planning, bespoke 3D development, and turnkey supervision with curated material schedules.'}
                </p>
              </div>

              <div>
                <h4 className="text-[11px] uppercase tracking-wider font-sans text-[#686F58] font-medium mb-1.5">
                  Studio Commitment
                </h4>
                <p className="text-xs sm:text-sm text-[#26201C]/75 leading-relaxed font-sans font-light">
                  {info.commitmentText ||
                    'Transparent timelines, fixed budgets, artisan fabrication, and strict architectural execution on site.'}
                </p>
              </div>
            </div>

            {/* Studio Coordinates & Social Links */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1 text-xs font-sans">
              <div>
                <span className="block text-[10px] tracking-wider uppercase text-[#686F58] font-medium mb-0.5">
                  Core Practice
                </span>
                <span className="text-sm font-serif text-[#26201C]">
                  Residential &amp; Boutique Interior Architecture
                </span>
              </div>

              {socialLinks.length > 0 && (
                <div className="flex items-center space-x-2">
                  {socialLinks.map((soc) => (
                    <a
                      key={soc.id}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 text-xs text-[#26201C] hover:text-[#B46B4E] border border-[#DCD3C5] hover:border-[#B46B4E] px-2.5 py-1 transition-colors rounded-xs"
                    >
                      {soc.icon}
                      <span>{soc.label}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Optional Admin-Controlled "Why Work With Us" Block */}
        {info.whyChooseUsEnabled && info.whyChooseUsItems.length > 0 && (
          <div className="mt-20 pt-12 border-t border-[#DCD3C5]">
            <div className="flex items-center justify-between mb-8">
              <span className="text-xs uppercase tracking-wider font-sans text-[#686F58] font-medium">
                Pillars of Practice
              </span>
              <span className="text-[11px] font-mono text-[#686F58] uppercase">Studio Principles</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {info.whyChooseUsItems.map((item, idx) => (
                <article key={item.id} className="bg-white/80 border border-[#DCD3C5] p-6 space-y-2.5 rounded-xs">
                  <span className="font-mono text-xs text-[#B46B4E] font-medium">0{idx + 1}</span>
                  <h3 className="font-serif text-xl text-[#26201C] font-normal">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#26201C]/75 font-sans font-light leading-relaxed">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
