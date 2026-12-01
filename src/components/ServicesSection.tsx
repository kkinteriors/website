import React, { useState, useEffect } from 'react';
import { getPublishedServices } from '../services/servicesService';
import { studioServices } from '../data/servicesData';
import type { Service } from '../types';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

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
      className="py-24 sm:py-32 bg-[#F5F1E9] text-[#29231F] relative overflow-hidden"
    >
      {/* Background Subtle Plaster Grain */}
      <div className="absolute inset-0 bg-plaster opacity-60 pointer-events-none" />

      <div className="relative w-full px-6 sm:px-12 lg:px-20 xl:px-24">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 md:mb-18 pb-6 border-b border-[#E8DFD1]">
          <div className="space-y-3">
            <div className="flex items-center space-x-2.5 text-xs tracking-[0.2em] uppercase font-sans text-[#72563F] font-semibold">
              <span className="w-6 h-px bg-[#72563F]" />
              <span>Section 02 &bull; Core Services &bull; Official PDF Profile</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#29231F] leading-tight">
              Comprehensive interior solutions from blueprints to turnkey handover.
            </h2>
          </div>
          <p className="mt-4 md:mt-0 font-sans text-xs sm:text-sm text-[#29231F]/75 max-w-md font-light leading-relaxed">
            Whether you need precision working drawings, expert site supervision, or complete turnkey contracting with material guarantees, our studio provides clear, transparent execution.
          </p>
        </div>

        {/* Desktop Editorial Layout: Left List + Right Active Service Dossier */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          {/* Left Column: Numbered Service Selectors */}
          <div className="lg:col-span-5 divide-y divide-[#E8DFD1] border-y border-[#E8DFD1] bg-white/60 rounded-xs">
            {displayList.map((service: Service) => {
              const isActive = service.id === activeServiceId;

              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveServiceId(service.id)}
                  className={`w-full text-left py-6 px-6 transition-all duration-300 flex items-baseline justify-between group ${
                    isActive
                      ? 'bg-white border-l-4 border-[#72563F] pl-6 text-[#29231F] shadow-2xs'
                      : 'hover:bg-white/80 border-l-4 border-transparent text-[#29231F]/70 hover:text-[#29231F]'
                  }`}
                >
                  <div className="space-y-1.5 pr-4">
                    <span className="font-mono text-xs text-[#A68B62] font-semibold tracking-wider">
                      {service.number}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-normal leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-xs font-sans line-clamp-1 text-[#29231F]/60 font-light">
                      {service.tagline}
                    </p>
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                      isActive
                        ? 'text-[#72563F] translate-x-1 -translate-y-1'
                        : 'text-[#A68B62]/60 group-hover:text-[#72563F] group-hover:translate-x-0.5'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Service Visual Showcase & Scope Deliverables */}
          <div className="lg:col-span-7 bg-white border border-[#E8DFD1] p-8 sm:p-10 shadow-xs rounded-xs space-y-8 animate-fadeIn">
            {/* Real Interior Photograph */}
            <div className="relative h-72 sm:h-96 w-full overflow-hidden bg-[#E8DFD1] rounded-xs border border-[#E8DFD1]">
              <img
                src={activeService.image}
                alt={activeService.title}
                className="w-full h-full object-cover object-center filter brightness-[0.98] hover:scale-101 transition-transform duration-700 ease-out"
              />
              <div className="absolute top-4 left-4 bg-[#F5F1E9]/95 backdrop-blur-xs px-3 py-1 border border-[#E8DFD1] text-[10px] uppercase font-sans tracking-widest text-[#72563F] font-semibold">
                Service Discipline &bull; {activeService.number}
              </div>
            </div>

            {/* Service Details & PDF Scope Deliverables */}
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#29231F]">
                  {activeService.title}
                </h3>
                <p className="font-serif italic text-sm text-[#72563F] mt-1">
                  {activeService.tagline}
                </p>
              </div>

              <p className="text-sm font-sans text-[#29231F]/80 leading-relaxed font-light">
                {activeService.description}
              </p>

              {/* Scope Checklist from PDF */}
              <div className="pt-2">
                <h4 className="text-xs font-sans uppercase tracking-[0.2em] text-[#72563F] font-semibold mb-3">
                  Key Scope &amp; Deliverables
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeService.scopeItems.map((item: string) => (
                    <div key={item} className="flex items-start space-x-2.5 text-xs text-[#29231F]/85 font-sans">
                      <CheckCircle2 className="w-4 h-4 text-[#72563F] shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-[#E8DFD1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-xs font-sans text-[#29231F]/60">
                  Fixed pricing and milestone schedules tailored to your floorplan.
                </span>
                <button
                  type="button"
                  onClick={() => onSelectService(activeService.title)}
                  className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-[#72563F] hover:bg-[#29231F] text-[#F5F1E9] text-xs uppercase tracking-widest font-sans font-medium transition-colors rounded-xs shadow-xs"
                >
                  <span>Enquire for This Service</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile View: Stacked Service Accordion Cards */}
        <div className="lg:hidden space-y-6">
          {displayList.map((service: Service) => (
            <div
              key={service.id}
              className="bg-white border border-[#E8DFD1] p-6 space-y-4 rounded-xs shadow-2xs"
            >
              <div className="relative h-56 w-full overflow-hidden bg-[#E8DFD1] rounded-xs">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-1">
                <span className="font-mono text-xs text-[#A68B62] font-semibold">{service.number}</span>
                <h3 className="font-serif text-2xl text-[#29231F]">{service.title}</h3>
                <p className="font-serif italic text-xs text-[#72563F]">{service.tagline}</p>
              </div>
              <p className="text-xs font-sans text-[#29231F]/80 leading-relaxed font-light">
                {service.description}
              </p>
              <div className="space-y-2 pt-2">
                {service.scopeItems.slice(0, 3).map((item) => (
                  <div key={item} className="flex items-start space-x-2 text-xs text-[#29231F]/80">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#72563F] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onSelectService(service.title)}
                className="w-full mt-2 py-3 bg-[#72563F] text-[#F5F1E9] text-xs uppercase tracking-widest font-sans font-medium flex items-center justify-center space-x-2 rounded-xs"
              >
                <span>Request Service Details</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
