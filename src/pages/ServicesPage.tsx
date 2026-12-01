import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Layers,
  Compass,
  Ruler,
  Hammer,
} from 'lucide-react';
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

  // Official services verified directly from KK Interior Design Studio Profile PDF (Page 4)
  // paired with authentic PDF drawings & executed photography
  const services = [
    {
      id: 'drawings',
      num: '01',
      title: 'Consultancy with Drawings',
      subtitle: 'Official Service Tier • Architectural Drawings',
      icon: Layers,
      image: '/assets/extracted_pdf/page_04_img_02.jpg',
      imageCaption: '2D Architectural Space Planning Layout — Official Studio Profile',
      description:
        'Comprehensive architectural layout and technical drawing packages for residential and commercial clients who already have execution teams and require precise design blueprints.',
      deliverables: [
        '2D architectural spatial layouts and furniture placement plans',
        '3D visualization perspectives & interior color studies',
        'Detailed working drawings (civil changes, carpentry & joinery)',
        'Services drawings (electrical, lighting points & plumbing schedules)',
      ],
      idealFor:
        'Clients with independent contractors seeking complete 2D, 3D, working, and services drawings.',
    },
    {
      id: 'supervision',
      num: '02',
      title: 'Consultancy with Supervision',
      subtitle: 'Official Service Tier • Drawings & Site Supervision',
      icon: Compass,
      image: '/assets/extracted_pdf/page_04_img_03.jpg',
      imageCaption: '3D Isometric Spatial Visualization — Official Studio Profile',
      description:
        'Combines full 2D and 3D design documentation with scheduled on-site supervision and material specification to ensure contractors build faithfully to design drawings.',
      deliverables: [
        'Complete 2D architectural plans & 3D spatial drawings',
        'On-site supervision visits across project execution milestones',
        'Material specification guidance (timber, stone, laminates & hardware)',
      ],
      idealFor:
        'Clients coordinating contractors directly while relying on designer oversight and material curation.',
    },
    {
      id: 'turnkey',
      num: '03',
      title: 'Turnkey Project Execution',
      subtitle: 'Official Service Tier • End-to-End Delivery',
      icon: Ruler,
      image: '/assets/extracted_pdf/page_04_img_04.jpg',
      imageCaption: 'Executed Custom TV Unit & Timber Doorway — Official Studio Profile',
      description:
        'Complete single-point design and build execution under KK Interior Design Studio supervision—combining architectural drawings, dedicated site supervisor, material supply, fixed time period planning, and labour contracting.',
      deliverables: [
        'Complete 2D layouts and 3D interior drawings',
        'Dedicated site supervisor overseeing daily site progress',
        'Full material supply & coordinated vendor procurement',
        'Fixed time period planning & full labour contract execution',
      ],
      idealFor:
        'Homeowners and commercial brands seeking complete design, materials, and build accountability.',
    },
    {
      id: 'commercial-residential',
      num: '04',
      title: 'Residential & Commercial Interiors',
      subtitle: 'Villas, Residences, Salons, Cafes & Corporate Offices',
      icon: Hammer,
      image: '/assets/extracted_pdf/page_36_img_01.jpg',
      imageCaption: 'Mrs. Meenakshi Kothmire Residence, Nashik — Coffered Living Room',
      description:
        'Across 10+ years and more than 100 completed projects, our team of interior designers, 3D visualizers, contractors, project managers, and supervisors shapes functional residential and commercial spaces across Nashik, Kalyan, Thane, and Mumbai.',
      deliverables: [
        'Private villas, bungalows, and multi-room residences',
        'Luxury salons and spa environments with specialized styling & wash stations',
        'Boutique cafes and corporate executive office interiors',
      ],
      idealFor:
        'Residential families, luxury salon founders, hospitality spaces, and corporate offices.',
    },
  ];

  const faqs = [
    {
      q: 'What are the core service options offered by KK Interior Design Studio?',
      a: 'We offer three clear engagement pathways as detailed in our company profile: Consultancy with Drawings (2D, 3D, working & services drawings), Consultancy with Supervision (2D/3D drawings, site supervision & material specification), and Turnkey Project Execution (drawings, site supervisor, material supply, fixed time period & labour contract).',
    },
    {
      q: 'Which cities and regions do you serve?',
      a: 'Our office is located at 15, 2nd Floor, SK Open Mall, Near BYK Signal, College Road, Nashik. We design and execute residential and commercial commissions across Nashik, Kalyan, Thane, and Mumbai.',
    },
    {
      q: 'How do Silver, Gold, and Platinum Packages work?',
      a: 'The three package tiers provide structured comparison options. Items currently marked as "Requires Studio Confirmation" are customized and confirmed by founders Koyal Garud and Kunal Garud after reviewing your property layout and exact requirements.',
    },
  ];

  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-[#F5F1E9] text-[#29231F] min-h-screen relative">
      <div className="absolute inset-0 bg-plaster opacity-50 pointer-events-none" />

      {/* A. SERVICES SECTION */}
      <div className="relative w-full px-6 sm:px-12 lg:px-20 xl:px-24">
        <div className="flex items-center space-x-2.5 text-xs tracking-[0.22em] uppercase font-sans text-[#72563F] mb-5 pb-4 border-b border-[#E8DFD1] font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#72563F]" />
          <span>Section A &bull; Official Scope of Practice</span>
        </div>

        <div className="max-w-4xl space-y-5 mb-14">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#29231F] leading-[1.1] tracking-tight">
            Services tailored from initial spatial drawings to full turnkey handover.
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#29231F]/80 font-light leading-relaxed max-w-2xl">
            Guided by interior designers Koyal Garud and Kunal Garud, choose the level of studio involvement suited to your residential or commercial commission.
          </p>
        </div>

        {/* Service Cards with Authentic PDF Drawings & Project Photography */}
        <div className="space-y-10 mb-20">
          {services.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.id}
                className="bg-white border border-[#E8DFD1] hover:border-[#72563F] transition-colors p-6 sm:p-10 rounded-xs"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Left: Authentic Architectural Photo / Technical Visual */}
                  <div className="lg:col-span-4">
                    <div className="bg-[#FAF8F5] p-2.5 border border-[#E8DFD1]">
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#ECE6DA]">
                        <img
                          src={srv.image}
                          alt={srv.imageCaption}
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                      <p className="mt-2 text-[11px] font-sans text-[#72563F] text-center">
                        {srv.imageCaption}
                      </p>
                    </div>
                  </div>

                  {/* Middle: Narrative & CTA */}
                  <div className="lg:col-span-4 space-y-4">
                    <div className="flex items-center space-x-3">
                      <span className="font-mono text-2xl font-light text-[#72563F]">
                        {srv.num}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#E8DFD1] flex items-center justify-center">
                        <Icon className="w-4 h-4 text-[#72563F]" />
                      </div>
                    </div>

                    <p className="text-[11px] uppercase tracking-wider font-mono text-[#A68B62] font-semibold">
                      {srv.subtitle}
                    </p>

                    <h2 className="font-serif text-2xl sm:text-3xl text-[#29231F] font-normal leading-snug">
                      {srv.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-[#29231F]/80 font-sans font-light leading-relaxed">
                      {srv.description}
                    </p>

                    <button
                      type="button"
                      onClick={() => onOpenEnquiry(srv.title)}
                      className="inline-flex items-center space-x-2 text-xs uppercase tracking-wider font-sans font-semibold text-[#72563F] hover:text-[#29231F] transition-colors pt-1"
                    >
                      <span>Enquire About This Service</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Right: Verified Deliverables */}
                  <div className="lg:col-span-4 bg-[#FAF8F5] p-6 border border-[#E8DFD1] rounded-xs space-y-3 self-stretch flex flex-col justify-between">
                    <div className="space-y-3">
                      <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#72563F] font-semibold block">
                        Deliverables &amp; Scope
                      </span>
                      <ul className="space-y-2.5">
                        {srv.deliverables.map((del, dIdx) => (
                          <li
                            key={dIdx}
                            className="flex items-start space-x-2.5 text-xs text-[#29231F]/85 font-sans"
                          >
                            <Check className="w-4 h-4 text-[#72563F] shrink-0 mt-0.5" />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 mt-4 border-t border-[#E8DFD1] text-xs font-sans">
                      <span className="font-semibold text-[#72563F] block mb-0.5">
                        Recommended for:
                      </span>
                      <span className="italic font-serif text-[#29231F]/85">{srv.idealFor}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* B. DEDICATED PACKAGES COMPARISON SECTION (Silver / Gold / Platinum) */}
      <PackagesSection onSelectPackage={(pkgName) => onOpenEnquiry(pkgName)} />

      {/* C. PRACTICE FAQs & CONSULTATION CTA */}
      <div className="relative w-full px-6 sm:px-12 lg:px-20 xl:px-24 pt-20">
        <div className="mb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-4 border-b border-[#E8DFD1]">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#72563F] font-semibold block mb-2">
                Frequently Asked Questions
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#29231F]">
                Understanding Our Practice
              </h2>
            </div>
            <span className="text-xs font-mono text-[#A68B62] mt-2 sm:mt-0">
              COMMISSIONS &amp; CONSULTATIONS
            </span>
          </div>

          <div className="space-y-4 max-w-4xl mx-auto">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white border border-[#E8DFD1] rounded-xs transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left p-6 flex items-center justify-between space-x-4 focus:outline-none"
                  >
                    <span className="font-serif text-lg sm:text-xl text-[#29231F]">{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-[#72563F] shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#A68B62] shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 text-xs sm:text-sm text-[#29231F]/80 font-sans font-light leading-relaxed border-t border-[#E8DFD1] pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Consultation CTA */}
        <div className="bg-[#29231F] text-[#F5F1E9] p-10 sm:p-14 rounded-xs border border-[#72563F]/30 text-center space-y-5">
          <span className="inline-block text-xs uppercase tracking-[0.22em] font-sans text-[#A68B62] font-semibold">
            Consultation Request
          </span>

          <h3 className="font-serif text-3xl sm:text-4xl font-light text-white max-w-2xl mx-auto leading-snug">
            Ready to discuss your residential or commercial space?
          </h3>

          <p className="text-xs sm:text-sm text-[#F5F1E9]/75 font-sans font-light max-w-xl mx-auto leading-relaxed">
            Share your property details and brief. Koyal Garud and Kunal Garud will recommend the right consultancy or turnkey scope.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenEnquiry('Services Consultation')}
              className="px-8 py-3.5 bg-[#72563F] hover:bg-[#A68B62] text-[#F5F1E9] text-xs uppercase tracking-widest font-sans font-semibold transition-colors rounded-xs flex items-center space-x-2"
            >
              <span>Schedule Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/portfolio')}
              className="px-7 py-3.5 border border-[#F5F1E9]/25 hover:border-white text-white text-xs uppercase tracking-wider font-sans font-medium transition-colors"
            >
              Explore 3D Portfolio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
