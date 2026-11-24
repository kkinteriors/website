import React, { useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, ChevronUp, Sparkles, Layers, Compass, Ruler, Hammer } from 'lucide-react';
import { PackagesSection } from '../components/PackagesSection';
import type { SiteSettings } from '../types';

interface ServicesPageProps {
  onOpenEnquiry: (prefillType?: string) => void;
  onNavigate: (path: string) => void;
  settings?: SiteSettings;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onOpenEnquiry,
  onNavigate,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const disciplines = [
    {
      id: 'residential',
      num: '01',
      title: 'Comprehensive Residential Interior Architecture',
      subtitle: 'Private Residences & Luxury Apartments',
      icon: Layers,
      description:
        'Complete end-to-end interior architecture for luxury penthouses, private villas, and contemporary apartments. We re-engineer spatial flow, choreograph daylight, and design every room as a harmonious living environment.',
      deliverables: [
        'Spatial layout optimization & civil structural modifications',
        'Custom lighting design, electrical plans & daylight choreography',
        'Floor, ceiling & wall finish schedules (plaster, stone, oak)',
        'Comprehensive 3D visual simulations & photorealistic elevations',
        'Bespoke sanitaryware, bathroom & kitchen architectural design',
      ],
      idealFor: 'Full-home transformations, new luxury possession, and bespoke villas',
    },
    {
      id: 'millwork',
      num: '02',
      title: 'Bespoke Millwork, Doors & Architectural Joinery',
      subtitle: 'Artisan Cabinetry & Signature Portals',
      icon: Hammer,
      description:
        'Custom-crafted architectural millwork engineered to millimeter precision. From our signature monumental double pivot doors to integrated fluted wall paneling, concealed wardrobes, and floating stone credenzas.',
      deliverables: [
        'Signature grand monumental entrance & interior pivot doors',
        'Custom walk-in dressing suites with concealed LED joinery',
        'Acoustic wall paneling in European white oak & linen',
        'Curated bookmatched veneer selection & solid wood profiling',
        'Bespoke architectural hardware in brushed bronze & blackened steel',
      ],
      idealFor: 'Clients seeking heirloom-quality joinery and statement architectural features',
    },
    {
      id: 'commercial',
      num: '03',
      title: 'Commercial & Boutique Hospitality Environments',
      subtitle: 'Executive Suites, Galleries & Dining',
      icon: Compass,
      description:
        'Atmospheric commercial spaces designed to reinforce brand prestige and human comfort. We translate institutional identity into quiet, elegant environments with acoustic calm and durable materiality.',
      deliverables: [
        'Executive boardrooms, private family offices & design studios',
        'Boutique restaurant, café & private member club interiors',
        'Acoustically engineered ceiling & partition systems',
        'High-traffic architectural stone & commercial finish specifications',
        'Complete regulatory compliance, MEP & HVAC coordination',
      ],
      idealFor: 'Discerning businesses, executive offices, and boutique hospitality brands',
    },
    {
      id: 'turnkey',
      num: '04',
      title: 'Turnkey Atelier Execution & Construction Oversight',
      subtitle: 'Single-Point Accountability & Site Supervision',
      icon: Ruler,
      description:
        'We oversee every detail on site from structural demolition to the final white-glove styling. Our rigorous project management ensures exacting adherence to drawings, material provenance, and strict timeline milestones.',
      deliverables: [
        'Dedicated on-site architectural supervisor & project manager',
        'Detailed itemized Bill of Quantities (BOQ) with transparent costs',
        'Artisan contractor coordination & weekly milestone reporting',
        'Material quality verification & provenance certifications',
        'White-glove handover with complete maintenance manuals',
      ],
      idealFor: 'Clients who want complete peace of mind and uncompromising build quality',
    },
  ];

  const faqs = [
    {
      q: 'What is the studio’s design process and how does a commission begin?',
      a: 'Every commission begins with an initial 30-minute discovery conversation where we review your architectural floorplans, timeline, and lifestyle requirements. We then conduct an on-site spatial study and present a comprehensive design proposal outlining scope, 3D simulations, and itemized fee structures.',
    },
    {
      q: 'Do you take on projects outside your primary studio location?',
      a: 'Yes. We accept selective residential and boutique commercial commissions across India. For outstation projects, our principal design team conducts scheduled on-site inspections while collaborating with verified local contractors and our trusted master artisans.',
    },
    {
      q: 'Can KK Interiors & Designs work with our existing civil architect or contractor?',
      a: 'Certainly. We regularly collaborate with civil architects, structural engineers, and independent general contractors, providing detailed architectural interior sets, MEP schematics, and joinery drawings to ensure seamless integration.',
    },
    {
      q: 'What is the typical timeline for a complete residential commission?',
      a: 'Design schematics, 3D visualizations, and material selections typically take 4 to 8 weeks. Site execution ranges from 3 to 6 months depending on the scale, structural re-engineering, and bespoke joinery complexity.',
    },
    {
      q: 'How are material procurement and transparency handled?',
      a: 'We operate with strict financial transparency. Clients receive itemized bills of quantities and direct manufacturer invoices for natural stones, woods, fittings, and appliances, ensuring complete provenance with zero hidden markups.',
    },
    {
      q: 'Are your designs completely custom, or do you use catalog templates?',
      a: 'Every KK Interiors project is 100% bespoke. We do not use cookie-cutter templates or mass-produced modular cabinets. Every room layout, millwork detail, door profile, and material combination is designed uniquely for you.',
    },
  ];

  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-[#FAF8F5] text-[#26201C] min-h-screen">
      {/* Background Plaster Texture */}
      <div className="absolute inset-0 bg-plaster opacity-60 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Page Header */}
        <div className="flex items-center space-x-2.5 text-xs tracking-[0.24em] uppercase font-sans text-[#686F58] mb-6 pb-4 border-b border-[#DCD3C5]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B46B4E]" />
          <span>Scope of Practice &bull; Architectural Disciplines</span>
        </div>

        <div className="max-w-4xl space-y-6 mb-16 sm:mb-20">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#26201C] leading-[1.12] tracking-tight">
            We breathe life into design through structural clarity and bespoke joinery.
          </h1>
          <p className="font-sans text-base sm:text-lg text-[#26201C]/80 font-light leading-relaxed max-w-3xl">
            From comprehensive residential masterplans to single-element heirloom millwork, explore our architectural disciplines and execution standards.
          </p>
        </div>

        {/* 4 Core Disciplines - Architectural Cards */}
        <div className="space-y-12 mb-24">
          {disciplines.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                id={item.id}
                className="bg-white/70 border border-[#DCD3C5] hover:border-[#B46B4E] transition-all duration-300 p-8 sm:p-12 rounded-xs shadow-xs"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Column: Number & Title */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="font-mono text-2xl font-light text-[#B46B4E]">
                          {item.num}
                        </span>
                        <span className="text-[10px] tracking-widest uppercase font-sans text-[#686F58]">
                          {item.subtitle}
                        </span>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#DCD3C5] flex items-center justify-center">
                        <Icon className="w-4 h-4 text-[#B46B4E]" />
                      </div>
                    </div>

                    <h2 className="font-serif text-2xl sm:text-3xl text-[#26201C] font-normal leading-snug">
                      {item.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-[#26201C]/75 font-sans font-light leading-relaxed">
                      {item.description}
                    </p>

                    <div className="pt-2">
                      <span className="text-[11px] font-sans text-[#686F58] font-medium block mb-1">
                        Recommended for:
                      </span>
                      <span className="text-xs font-serif italic text-[#26201C]">
                        {item.idealFor}
                      </span>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onOpenEnquiry(item.title)}
                        className="inline-flex items-center space-x-2 text-xs uppercase tracking-wider font-sans font-medium text-[#B46B4E] hover:text-[#26201C] transition-colors"
                      >
                        <span>Commission this scope</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Key Deliverables List */}
                  <div className="lg:col-span-7 bg-[#FAF8F5] p-6 sm:p-8 border border-[#DCD3C5]/70 rounded-xs space-y-3">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-sans text-[#686F58] font-medium block mb-2">
                      Scope Inclusions &amp; Architectural Deliverables
                    </span>
                    <ul className="space-y-3">
                      {item.deliverables.map((del, dIdx) => (
                        <li key={dIdx} className="flex items-start space-x-3 text-xs sm:text-sm text-[#26201C]/80 font-sans">
                          <Check className="w-4 h-4 text-[#B46B4E] shrink-0 mt-0.5" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Embedded Packages Section */}
        <div className="mb-24">
          <PackagesSection onSelectPackage={(pkgName) => onOpenEnquiry(pkgName)} />
        </div>

        {/* Studio FAQs (Reference 2 Monograph Style) */}
        <div className="mb-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-4 border-b border-[#DCD3C5]">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#686F58] font-medium block mb-2">
                Frequently Asked Questions
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#26201C]">
                Understanding Our Working Practice
              </h2>
            </div>
            <span className="text-xs font-mono text-[#686F58] mt-2 sm:mt-0">
              COMMISSIONS / PROTOCOLS
            </span>
          </div>

          <div className="space-y-4 max-w-4xl mx-auto">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white/80 border border-[#DCD3C5] rounded-xs transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left p-6 sm:p-7 flex items-center justify-between space-x-4 focus:outline-none"
                  >
                    <span className="font-serif text-lg sm:text-xl text-[#26201C]">
                      {faq.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-[#B46B4E] shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#686F58] shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-7 sm:px-7 text-xs sm:text-sm text-[#26201C]/75 font-sans font-light leading-relaxed border-t border-[#DCD3C5]/40 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Final CTA Banner */}
        <div className="relative overflow-hidden bg-[#1F1B18] text-[#FAF8F5] p-10 sm:p-14 rounded-xs border border-[#FAF8F5]/10 shadow-lg text-center space-y-6">
          <span className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.22em] font-sans text-[#BAA27E] font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#B46B4E]" />
            <span>Consultation Request</span>
          </span>

          <h3 className="font-serif text-3xl sm:text-4xl font-light text-white max-w-2xl mx-auto leading-snug">
            Have a project or floorplan ready for architectural review?
          </h3>

          <p className="text-xs sm:text-sm text-[#FAF8F5]/70 font-sans font-light max-w-xl mx-auto leading-relaxed">
            Share your property location and requirements. We will prepare an initial appraisal and schedule an architectural discovery session.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenEnquiry('Services Consultation')}
              className="px-8 py-3.5 bg-[#B46B4E] hover:bg-white text-white hover:text-[#1F1B18] text-xs uppercase tracking-widest font-sans font-medium transition-all duration-300 rounded-xs shadow-xs flex items-center space-x-2"
            >
              <span>Book Discovery Session</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/portfolio')}
              className="px-7 py-3.5 border border-[#FAF8F5]/25 hover:border-white text-white text-xs uppercase tracking-wider font-sans font-medium transition-colors"
            >
              View Selected Works
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
