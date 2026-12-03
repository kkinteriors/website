import React from 'react';
import { ArrowUpRight, CheckCircle2, MapPin, Phone, Mail } from 'lucide-react';
import type { SiteSettings } from '../types';

interface AboutPageProps {
  onOpenEnquiry: (prefillType?: string) => void;
  onNavigate: (path: string) => void;
  settings?: SiteSettings;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onOpenEnquiry,
  onNavigate,
  settings,
}) => {
  const practicePillars = [
    {
      number: '01',
      title: 'Thoughtful Spatial Planning',
      subtitle: 'Distinct Approach & Design',
      description:
        'Known for a thoughtful, client-centered approach to designing, furnishing, and executing residential and commercial environments shaped around everyday use.',
    },
    {
      number: '02',
      title: 'Versatile Studio Team',
      subtitle: 'Coordinated Specialists',
      description:
        'Our collaborative team brings together Interior Designers, 3D Visualizers, Contractors, Vendors, Project Managers, and Site Supervisors under unified leadership.',
    },
    {
      number: '03',
      title: '10+ Years of Practice',
      subtitle: '100+ Completed Projects',
      description:
        'Over the past decade, KK Interior Design Studio has completed more than 100 residential homes, bungalows, luxury salons, cafes, and corporate offices across Maharashtra.',
    },
    {
      number: '04',
      title: 'End-to-End Accountability',
      subtitle: 'Drawings Through Execution',
      description:
        'Whether engaged for technical architectural drawings, site supervision, or full turnkey delivery, we stay accountable to design clarity and execution standards.',
    },
  ];

  const studioAddress =
    settings?.address ||
    '15, 2nd Floor, SK Open Mall, Near BYK Signal, College Road, Nashik, Maharashtra';
  const studioPhone = settings?.phone || '+91 97655 28013';
  const studioEmail =
    settings?.email && settings.email !== 'inquiries@kkinterior.co'
      ? settings.email
      : 'kkinteriordesign37@gmail.com';

  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-[#F5F1E9] text-[#29231F] min-h-screen relative">
      <div className="absolute inset-0 bg-plaster opacity-50 pointer-events-none" />

      <div className="relative w-full px-6 sm:px-12 lg:px-20 xl:px-24">
        {/* Eyebrow */}
        <div className="flex items-center space-x-2.5 text-xs tracking-[0.22em] uppercase font-sans text-[#72563F] mb-8 pb-4 border-b border-[#E8DFD1] font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#72563F]" />
          <span>About KK Interior Design Studio &bull; Nashik, Maharashtra</span>
        </div>

        {/* Balanced Editorial Hero Spread (Replaces oversized full-width image) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-20 pb-16 border-b border-[#E8DFD1]">
          <div className="lg:col-span-7 space-y-5">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#29231F] leading-[1.1] tracking-tight">
              Designing meaningful residential and commercial environments for over a decade.
            </h1>

            <p className="font-sans text-sm sm:text-base text-[#29231F]/80 font-light leading-relaxed max-w-2xl">
              KK Interior Design Studio is an established interior design practice based in Nashik District, recognized for its thoughtful approach to designing, furnishing, and executing residential and commercial spaces.
            </p>

            <p className="font-sans text-sm text-[#29231F]/75 font-light leading-relaxed max-w-2xl">
              With a collaborative team spanning interior designers, 3D visualizers, contractors, vendors, project managers, and supervisors, KK ID has completed more than 100 successful projects over the last 10 years.
            </p>

            <div className="pt-2 flex flex-wrap gap-6 text-xs font-mono text-[#72563F]">
              <div>
                <span className="text-2xl font-serif font-light text-[#29231F] block">10+</span>
                <span>Years of Practice</span>
              </div>
              <div className="w-px bg-[#E8DFD1]" />
              <div>
                <span className="text-2xl font-serif font-light text-[#29231F] block">100+</span>
                <span>Completed Projects</span>
              </div>
              <div className="w-px bg-[#E8DFD1]" />
              <div>
                <span className="text-2xl font-serif font-light text-[#29231F] block">5 + 8</span>
                <span>Featured Profile Works</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-[#29231F]/80 p-3 rounded-[2px]">
              <div className="bg-[#FAF8F5] p-2 border border-[#E8DFD1]">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#ECE6DA]">
                  <img
                    src="/assets/projects/lw-salon-06-wash-bay-wide.jpg"
                    alt="Lookwell Salon execution detailing by KK Interior Design Studio"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
              <p className="pt-2.5 px-1 text-[11px] font-sans text-[#72563F] flex justify-between">
                <span>Lookwell Salon — Kalyan, Thane</span>
                <span className="font-mono text-[#A68B62]">Turnkey Commercial</span>
              </p>
            </div>
          </div>
        </div>

        {/* Studio Leadership & Authentic Founder Photograph (from Official Profile Page 43 & 73) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-20 pb-16 border-b border-[#E8DFD1]">
          <div className="lg:col-span-4">
            <div className="bg-white border border-[#29231F]/80 p-3 rounded-[2px] max-w-sm">
              <div className="bg-[#FAF8F5] p-2 border border-[#E8DFD1]">
                <div className="relative aspect-[3/4] overflow-hidden bg-[#ECE6DA]">
                  <img
                    src="/assets/extracted_pdf/page_43_img_01.jpg"
                    alt="Founders and Interior Designers Koyal Garud and Kunal Garud at Lookwell Salon"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <p className="pt-2.5 px-1 text-[11px] font-sans text-[#72563F] text-center">
                Koyal Garud &amp; Kunal Garud &bull; Interior Designers
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <span className="text-xs uppercase tracking-[0.22em] font-sans text-[#72563F] font-semibold block">
              Leadership &amp; Designers
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#29231F]">
              Koyal Garud &amp; Kunal Garud
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#29231F]/80 font-sans font-light leading-relaxed">
              <p>
                Led by interior designers Koyal Garud and Kunal Garud, KK Interior Design Studio works closely with families, business owners, and commercial organizations to create functional, welcoming environments across Nashik, Kalyan, Thane, and Mumbai.
              </p>
              <p>
                Our multidisciplinary studio structure brings interior designers, 3D visualizers, trusted contractors, vendors, project managers, and site supervisors onto one coordinated platform—allowing projects to transition smoothly from 2D concept layouts to site execution.
              </p>
            </div>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans text-[#29231F]/80 border-t border-[#E8DFD1]">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#A68B62] shrink-0 mt-0.5" />
                <span>{studioAddress}</span>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-[#A68B62] shrink-0" />
                  <a href={`tel:${studioPhone.replace(/\s+/g, '')}`} className="hover:text-[#72563F]">
                    {studioPhone}
                  </a>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-[#A68B62] shrink-0" />
                  <a href={`mailto:${studioEmail}`} className="hover:text-[#72563F]">
                    {studioEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Practice Pillars */}
        <section className="team-pillars mb-16" aria-labelledby="team-work-title">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-4 border-b border-[#E8DFD1]">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#72563F] font-semibold block mb-1.5">
                Core Capabilities
              </span>
              <h2
                id="team-work-title"
                className="font-serif text-3xl sm:text-4xl font-light text-[#29231F]"
              >
                How Our Team Works
              </h2>
            </div>
            <span className="text-xs font-mono text-[#A68B62] mt-2 sm:mt-0">
              STUDIO OVERVIEW
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {practicePillars.map((item) => (
              <div
                key={item.number}
                className="team-pillar-card bg-white border border-[#E8DFD1] p-7 rounded-xs space-y-3"
              >
                <div className="team-pillar-card__meta flex items-center justify-between pb-2.5 border-b border-[#E8DFD1]">
                  <span className="font-mono text-xl font-light text-[#72563F]">
                    {item.number}
                  </span>
                  <span className="text-[10px] tracking-widest uppercase font-sans text-[#A68B62] font-semibold">
                    {item.subtitle}
                  </span>
                </div>

                <h3 className="font-serif text-xl text-[#29231F]">{item.title}</h3>

                <p className="text-xs sm:text-sm text-[#29231F]/75 font-sans font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Verified Team Disciplines Strip */}
        <div className="mb-16 p-7 sm:p-10 bg-white border border-[#E8DFD1] rounded-xs">
          <h3 className="font-serif text-2xl text-[#29231F] font-light mb-5">
            In-House &amp; Execution Specialists
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm font-sans text-[#29231F]/80">
            {[
              'Interior Designers & Concept Planners',
              '3D Visualizers & Working Drawing Drafters',
              'Site Supervisors & Project Managers',
              'Master Carpenters & Joinery Vendors',
              'Civil, Electrical & Plumbing Contractors',
              'Material Sourcing & Finish Coordination',
            ].map((role, idx) => (
              <div key={idx} className="flex items-center space-x-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#72563F] shrink-0" />
                <span>{role}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Compact Call to Action Banner */}
        <div className="bg-[#29231F] text-[#F5F1E9] p-10 sm:p-14 rounded-xs border border-[#72563F]/30 text-center space-y-5">
          <span className="inline-block text-xs uppercase tracking-[0.22em] font-sans text-[#A68B62] font-semibold">
            Consult With Our Team
          </span>

          <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#F5F1E9] max-w-2xl mx-auto leading-snug">
            Discuss your upcoming residential or commercial project.
          </h3>

          <p className="text-xs sm:text-sm text-[#F5F1E9]/75 font-sans font-light max-w-xl mx-auto leading-relaxed">
            Reach out to Koyal Garud and Kunal Garud at our College Road studio in Nashik to arrange an initial consultation.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenEnquiry('About Studio Consultation')}
              className="px-8 py-3.5 bg-[#72563F] hover:bg-[#A68B62] text-[#F5F1E9] text-xs uppercase tracking-widest font-sans font-semibold transition-colors rounded-xs flex items-center space-x-2"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/portfolio')}
              className="px-7 py-3.5 border border-[#F5F1E9]/25 hover:border-[#F5F1E9] text-[#F5F1E9] text-xs uppercase tracking-wider font-sans font-medium transition-colors"
            >
              View Portfolio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
