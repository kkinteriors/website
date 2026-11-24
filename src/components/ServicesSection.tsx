import React, { useState, useEffect } from 'react';
import { getPublishedServices } from '../services/servicesService';
import { studioServices } from '../data/servicesData';
import type { Service } from '../types';
import { ArrowUpRight, Check } from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [servicesList, setServicesList] = useState<Service[]>([]);
  const [activeServiceId, setActiveServiceId] = useState<string>('');

  useEffect(() => {
    let isMounted = true;
    const fetchServices = async () => {
      try {
        const live = await getPublishedServices();
        if (isMounted) {
          if (live && live.length > 0) {
            setServicesList(live);
            setActiveServiceId(live[0].id);
          } else {
            // Graceful studio practice fallback using standard architectural disciplines
            setServicesList(studioServices);
            setActiveServiceId(studioServices[0].id);
          }
        }
      } catch (err) {
        console.warn('Could not load live services:', err);
        if (isMounted) {
          setServicesList(studioServices);
          setActiveServiceId(studioServices[0].id);
        }
      }
    };

    fetchServices();

    const handleUpdated = () => {
      fetchServices();
    };

    window.addEventListener('kk_services_updated', handleUpdated);
    return () => {
      isMounted = false;
      window.removeEventListener('kk_services_updated', handleUpdated);
    };
  }, []);

  const displayList = servicesList.length > 0 ? servicesList : studioServices;
  const activeService = displayList.find((s) => s.id === activeServiceId) || displayList[0];

  return (
    <section
      id="services"
      className="py-24 sm:py-32 bg-[#1F1B18] text-[#FAF8F5] relative overflow-hidden transition-colors duration-700"
    >
      {/* Background Subtle Plaster Texture for Dark Section */}
      <div className="absolute inset-0 bg-plaster-dark opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Editorial Section Header (Reference 2 Dark Monograph Style) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 md:mb-18 pb-6 border-b border-[#FAF8F5]/15">
          <div>
            <div className="flex items-center space-x-2.5 text-xs tracking-[0.2em] uppercase font-sans text-[#BAA27E] mb-3">
              <span className="w-5 h-px bg-[#B46B4E]" />
              <span>Section 02 &bull; Architectural Disciplines</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#FAF8F5] leading-tight">
              We breathe life into design through structural clarity.
            </h2>
          </div>
          <p className="mt-4 md:mt-0 font-sans text-xs sm:text-sm text-[#FAF8F5]/70 max-w-md font-light leading-relaxed">
            From comprehensive residential masterplans to bespoke joinery, every commission is executed with meticulous architectural rigour.
          </p>
        </div>

        {/* Desktop Editorial Monograph: Left Index + Right Live Viewport */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Numbered Discipline Selectors (Ref 2 signature style: 01, 02, 03, 04) */}
          <div className="lg:col-span-5 divide-y divide-[#FAF8F5]/10 border-y border-[#FAF8F5]/10">
            {displayList.map((service: Service) => {
              const isActive = service.id === activeServiceId;

              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveServiceId(service.id)}
                  className={`w-full text-left py-6 px-5 transition-all duration-300 flex items-baseline justify-between group ${
                    isActive
                      ? 'bg-[#29231F] border-l-2 border-[#B46B4E] pl-6 text-white'
                      : 'hover:bg-[#29231F]/50 border-l-2 border-transparent text-[#FAF8F5]/75 hover:text-white'
                  }`}
                >
                  <div className="space-y-1.5 pr-4">
                    <span className="font-mono text-xs text-[#BAA27E] tracking-wider">
                      {service.number}
                    </span>
                    <h3 className="font-serif text-xl xl:text-2xl font-normal group-hover:text-[#BAA27E] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-[#FAF8F5]/60 font-sans line-clamp-1 font-light">
                      {service.tagline}
                    </p>
                  </div>

                  <span
                    className={`text-xs font-mono transition-transform duration-300 shrink-0 ${
                      isActive
                        ? 'translate-x-1 text-[#B46B4E]'
                        : 'opacity-0 group-hover:opacity-100 text-[#FAF8F5]/40'
                    }`}
                  >
                    &rarr;
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Live Service Showcase Dossier */}
          {activeService && (
            <div className="lg:col-span-7 bg-[#29231F] border border-[#FAF8F5]/15 p-8 xl:p-10 space-y-6 shadow-xl rounded-xs">
              {activeService.image && (
                <div className="relative h-72 xl:h-80 overflow-hidden bg-black/40 border border-[#FAF8F5]/10 rounded-xs">
                  <img
                    key={activeService.id}
                    src={activeService.image}
                    alt={activeService.title}
                    loading="lazy"
                    className="w-full h-full object-cover filter brightness-[0.95] contrast-[1.05] transition-opacity duration-500 ease-in-out"
                  />
                  <div className="absolute top-4 left-4 bg-[#1F1B18]/90 backdrop-blur-xs px-3 py-1 border border-[#FAF8F5]/15 text-[10px] uppercase tracking-wider font-mono text-[#BAA27E]">
                    Discipline {activeService.number}
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider font-sans text-[#BAA27E] font-medium">
                    {activeService.tagline}
                  </span>
                  {activeService.startingPrice && (
                    <span className="text-xs font-mono text-[#B46B4E] uppercase tracking-wider">
                      {activeService.startingPrice}
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-3xl text-[#FAF8F5] font-normal">
                  {activeService.title}
                </h3>
                <p className="font-sans text-sm text-[#FAF8F5]/80 font-light leading-relaxed">
                  {activeService.description}
                </p>
              </div>

              {/* Scope Inclusions Checklist */}
              {activeService.scopeItems && activeService.scopeItems.length > 0 && (
                <div className="pt-4 border-t border-[#FAF8F5]/10 space-y-3">
                  <span className="text-[10px] uppercase tracking-wider font-sans text-[#BAA27E] font-medium block">
                    Scope of Engagement
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeService.scopeItems.map((item, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-xs text-[#FAF8F5]/85">
                        <Check className="w-3.5 h-3.5 text-[#B46B4E] mt-0.5 shrink-0" />
                        <span className="font-light">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Consultation Inquiry Link */}
              <div className="pt-4 border-t border-[#FAF8F5]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onSelectService(activeService.title)}
                  className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-[#FAF8F5] text-[#1F1B18] hover:bg-[#B46B4E] hover:text-[#FAF8F5] text-xs uppercase tracking-wider font-sans font-medium transition-all duration-300 rounded-xs shadow-xs"
                >
                  <span>Inquire Regarding Discipline</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-[11px] font-sans text-[#FAF8F5]/50 italic">
                  Custom scope calibrated to your spatial scale
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Mobile / Tablet Accordion Cards Layout */}
        <div className="lg:hidden space-y-6">
          {displayList.map((service: Service) => (
            <article
              key={service.id}
              className="bg-[#29231F] border border-[#FAF8F5]/15 p-6 space-y-4 rounded-xs"
            >
              {service.image && (
                <div className="relative h-56 overflow-hidden bg-black/40 border border-[#FAF8F5]/10 rounded-xs">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 text-[10px] font-mono bg-[#1F1B18]/90 text-[#BAA27E] px-2 py-0.5 border border-[#FAF8F5]/10">
                    {service.number}
                  </span>
                </div>
              )}

              <div>
                <span className="text-[10px] uppercase tracking-wider font-sans text-[#BAA27E] font-medium">
                  {service.tagline}
                </span>
                <h3 className="font-serif text-2xl text-[#FAF8F5] mt-1 font-normal">
                  {service.title}
                </h3>
                {service.startingPrice && (
                  <p className="text-[11px] font-mono text-[#B46B4E] uppercase tracking-wider mt-1">
                    {service.startingPrice}
                  </p>
                )}
                <p className="font-sans text-xs sm:text-sm text-[#FAF8F5]/80 font-light mt-2 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {service.scopeItems && service.scopeItems.length > 0 && (
                <ul className="space-y-1.5 pt-2 border-t border-[#FAF8F5]/10">
                  {service.scopeItems.slice(0, 3).map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-xs text-[#FAF8F5]/80">
                      <Check className="w-3.5 h-3.5 text-[#B46B4E] mt-0.5 shrink-0" />
                      <span className="font-light">{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="pt-3 border-t border-[#FAF8F5]/10">
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center space-x-1.5 text-xs tracking-wider uppercase font-sans text-[#FAF8F5] hover:text-[#B46B4E] font-medium transition-colors"
                >
                  <span>Inquire Regarding Discipline</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B46B4E]" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
