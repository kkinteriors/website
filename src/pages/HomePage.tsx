import React from 'react';
import { HeroSection } from '../components/HeroSection';
import type { Project, SiteSettings } from '../types';
import {
  ArrowUpRight,
  Ruler,
  Layers,
  Hammer,
  MapPin,
  Maximize2,
  ArrowRight,
  Eye,
} from 'lucide-react';

interface HomePageProps {
  onOpenProject: (project: Project) => void;
  onExploreWork: () => void;
  onOpenEnquiry: (prefillType?: string) => void;
  siteSettings: SiteSettings;
  entrancePhase: 'idle' | 'opening' | 'entered';
  liveProjects: Project[];
  onNavigate: (path: string) => void;
  initialProjectType?: string;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenProject,
  onExploreWork,
  onOpenEnquiry,
  siteSettings,
  entrancePhase,
  liveProjects,
  onNavigate,
}) => {
  // Select 3 representative signature commissions (distinct photo assets from Hero, About, and Services)
  const signatureHighlights = React.useMemo(() => {
    if (!liveProjects || liveProjects.length === 0) return [];

    const empirior = liveProjects.find((p) => p.id === 'project-aditya-kelkar-empirior');
    const pavanpreet = liveProjects.find((p) => p.id === 'project-pavanpreet-villa');
    const lookwellMulund = liveProjects.find((p) => p.id === 'project-lookwell-mulund');

    const selected: Project[] = [];
    if (empirior) selected.push(empirior);
    if (pavanpreet) selected.push(pavanpreet);
    if (lookwellMulund) selected.push(lookwellMulund);

    return selected.length === 3
      ? selected
      : liveProjects.filter((p) => !p.isArchivalRecord).slice(0, 3);
  }, [liveProjects]);

  // Verified service offerings directly from Official Profile Page 4
  const officialServices = [
    {
      num: '01',
      title: 'Consultancy with Drawings',
      subtitle: 'Architectural Layouts & Visualizations',
      desc: 'Comprehensive 2D layouts, 3D architectural drawings, detailed working drawings, and coordinated electrical and plumbing services drawings.',
      icon: Layers,
    },
    {
      num: '02',
      title: 'Consultancy with Supervision',
      subtitle: 'Drawings + Site Quality Control',
      desc: 'Complete 2D and 3D design documentation paired with dedicated on-site supervision and material specification approvals.',
      icon: Ruler,
    },
    {
      num: '03',
      title: 'Turnkey Project Execution',
      subtitle: 'Single-Point Design & Build',
      desc: 'End-to-end 2D and 3D planning, dedicated site supervisor, complete material supply, fixed-duration scheduling, and labour contracting.',
      icon: Hammer,
    },
  ];

  const studioStrengths = [
    {
      title: 'Founder-Supervised Practice',
      detail:
        'Led by interior designers Koyal Garud and Kunal Garud with over 10 years of industry practice across Nashik, Kalyan, Thane, and Mumbai.',
    },
    {
      title: 'Multidisciplinary Execution Team',
      detail:
        'Uniting interior designers, 3D visualizers, contractors, vendors, project managers, and site supervisors under single-point coordination.',
    },
    {
      title: '100+ Delivered Environments',
      detail:
        'Proven track record executing private villas, apartments, flagship salons, boutique hospitality, and executive corporate offices.',
    },
  ];

  const studioAddress =
    siteSettings?.address ||
    '15, 2nd Floor, SK Open Mall, Near BYK Signal, College Road, Nashik, Maharashtra';

  return (
    <div className="relative bg-[#F5F1E9] text-[#29231F] min-h-screen">
      {/* 1. EDITORIAL HERO SECTION */}
      <HeroSection
        onExploreWork={() => {
          if (onNavigate) onNavigate('/portfolio');
          else onExploreWork();
        }}
        onDiscussSpace={() => onOpenEnquiry('Studio Consultation')}
        entrancePhase={entrancePhase}
      />

      {/* 2. STUDIO IDENTITY INTRODUCTION */}
      <section className="py-16 sm:py-24 px-6 sm:px-12 lg:px-20 xl:px-24 border-t border-[#E8DFD1] bg-[#FAF8F5]">
        <div className="w-full">
          <div className="flex items-center space-x-2.5 text-xs tracking-[0.22em] uppercase font-sans text-[#72563F] mb-6 font-semibold">
            <span className="w-6 h-px bg-[#72563F]" />
            <span>The Studio &bull; KK Interior Design Studio</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#29231F] leading-[1.15] tracking-tight">
                Spaces designed with distinct ability, thoughtful planning, and enduring warmth.
              </h2>

              <p className="font-sans text-sm sm:text-base text-[#29231F]/80 font-light leading-relaxed">
                Headquartered at SK Open Mall on College Road in Nashik, KK Interior Design Studio has built its reputation over 10+ years and more than 100 completed residential and commercial projects across Maharashtra.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-[#72563F] hover:bg-[#29231F] text-[#F5F1E9] text-xs font-sans uppercase tracking-widest font-semibold transition-colors rounded-xs group"
                >
                  <span>About Studio &amp; Team</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white p-7 sm:p-8 border border-[#E8DFD1] rounded-xs space-y-5">
              <div className="flex items-center justify-between border-b border-[#E8DFD1] pb-3">
                <span className="font-mono text-xs uppercase text-[#72563F] tracking-widest font-bold">
                  Practice Overview
                </span>
                <span className="text-[11px] font-sans text-[#A68B62] uppercase tracking-wider">
                  Nashik &bull; Kalyan &bull; Thane &bull; Mumbai
                </span>
              </div>

              <div className="space-y-4">
                {studioStrengths.map((item, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-xs text-[#A68B62] font-semibold">
                        0{i + 1}.
                      </span>
                      <h3 className="font-serif text-base text-[#29231F]">{item.title}</h3>
                    </div>
                    <p className="text-xs text-[#29231F]/75 font-sans font-light leading-relaxed pl-5">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#E8DFD1] flex items-start space-x-2 text-xs text-[#72563F] font-sans">
                <MapPin className="w-3.5 h-3.5 text-[#A68B62] shrink-0 mt-0.5" />
                <span>{studioAddress}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OFFICIAL SERVICE PATHWAYS */}
      <section className="py-16 sm:py-24 px-6 sm:px-12 lg:px-20 xl:px-24 border-t border-[#E8DFD1] bg-[#F5F1E9]">
        <div className="w-full">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-4 border-b border-[#E8DFD1] gap-4">
            <div>
              <div className="flex items-center space-x-2 text-xs tracking-[0.2em] uppercase font-sans text-[#72563F] font-semibold mb-2">
                <span className="w-5 h-px bg-[#72563F]" />
                <span>Official Services</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#29231F]">
                Three Clear Ways We Work With You
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-wider font-sans text-[#72563F] hover:text-[#29231F] font-semibold group self-start sm:self-end"
            >
              <span>View Services &amp; Packages</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {officialServices.map((srv) => {
              const Icon = srv.icon;
              return (
                <div
                  key={srv.num}
                  className="bg-white border border-[#E8DFD1] hover:border-[#72563F] p-7 rounded-xs transition-colors flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#A68B62] font-semibold">
                        {srv.num}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#E8DFD1] flex items-center justify-center text-[#72563F]">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <div>
                      <h3 className="font-serif text-xl text-[#29231F]">{srv.title}</h3>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-[#A68B62] mt-1">
                        {srv.subtitle}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-[#29231F]/75 font-sans font-light leading-relaxed">
                      {srv.desc}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('/services')}
                    className="inline-flex items-center space-x-1.5 text-xs uppercase tracking-wider font-sans text-[#72563F] hover:text-[#29231F] font-semibold pt-2"
                  >
                    <span>Explore Service Inclusions</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CURATED PORTFOLIO HIGHLIGHTS (Strictly 3 Representative Commissions + 3D Gallery Entry) */}
      <section className="py-16 sm:py-24 px-6 sm:px-12 lg:px-20 xl:px-24 border-t border-[#E8DFD1] bg-[#FAF8F5]">
        <div className="w-full">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-4 border-b border-[#E8DFD1] gap-4">
            <div>
              <div className="flex items-center space-x-2 text-xs tracking-[0.2em] uppercase font-sans text-[#72563F] font-semibold mb-2">
                <span className="w-5 h-px bg-[#72563F]" />
                <span>Selected Commissions</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#29231F]">
                Featured Works
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/portfolio')}
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-wider font-sans text-[#72563F] hover:text-[#29231F] font-semibold group self-start sm:self-end"
            >
              <span>View All 13 Profile Works</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {signatureHighlights.map((proj, idx) => (
              <div
                key={proj.id}
                onClick={() => onOpenProject(proj)}
                className="bg-white border border-[#29231F]/80 p-3 rounded-[2px] hover:border-[#72563F] transition-colors cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="bg-[#FAF8F5] p-2.5 border border-[#E8DFD1]">
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#ECE6DA]">
                      <img
                        src={proj.heroImage}
                        alt={proj.title}
                        className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                      />
                    </div>
                  </div>

                  <div className="px-2 pt-4 pb-2 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#72563F]">
                      <span>0{idx + 1}</span>
                      <span className="uppercase">{proj.category}</span>
                    </div>

                    <h3 className="font-serif text-xl text-[#29231F] group-hover:text-[#72563F] transition-colors leading-snug">
                      {proj.title}
                    </h3>

                    <p className="text-xs text-[#72563F] font-sans font-medium flex items-center space-x-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#A68B62] shrink-0" />
                      <span className="truncate">{proj.location}</span>
                    </p>

                    <p className="text-xs text-[#29231F]/70 font-sans line-clamp-2 leading-relaxed">
                      {proj.tagline || proj.shortOverview}
                    </p>
                  </div>
                </div>

                <div className="px-2 pt-3 mt-2 border-t border-[#E8DFD1] flex items-center justify-between text-xs font-sans text-[#72563F] font-semibold">
                  <span className="flex items-center space-x-1.5">
                    <Eye className="w-3.5 h-3.5 text-[#A68B62]" />
                    <span>Inspect Project Dossier</span>
                  </span>
                  <Maximize2 className="w-3.5 h-3.5 text-[#A68B62]" />
                </div>
              </div>
            ))}
          </div>

          {/* 3D Virtual Museum Invitation */}
          <div className="bg-[#29231F] text-[#F5F1E9] p-8 sm:p-12 rounded-xs border border-[#A68B62]/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[11px] uppercase tracking-[0.22em] font-sans text-[#A68B62] font-semibold block">
                Interactive 3D Architectural Exhibition
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-light text-white leading-tight">
                Walk Inside Our Virtual Circular Museum Rotunda
              </h3>
              <p className="text-xs sm:text-sm text-[#E8DFD1]/85 font-sans font-light leading-relaxed">
                Explore our complete 13-commission archive (5 residential and 8 commercial) presented inside a real-time curved gallery corridor.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/portfolio')}
              className="px-7 py-3.5 bg-[#72563F] hover:bg-[#F5F1E9] text-[#F5F1E9] hover:text-[#29231F] text-xs uppercase tracking-widest font-sans font-semibold transition-colors rounded-xs shrink-0 flex items-center justify-center space-x-2"
            >
              <span>Enter 3D Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. STUDIO CONSULTATION CALLOUT */}
      <section className="py-16 sm:py-20 px-6 sm:px-12 lg:px-20 xl:px-24 border-t border-[#E8DFD1] bg-[#F5F1E9]">
        <div className="w-full max-w-4xl mx-auto text-center space-y-5 bg-white p-10 sm:p-14 border border-[#E8DFD1] rounded-xs">
          <span className="text-xs uppercase tracking-[0.22em] font-sans text-[#72563F] font-semibold block">
            Studio Consultations &bull; Nashik
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#29231F] leading-tight">
            Discuss Your Residential or Commercial Interior Project
          </h2>

          <p className="text-sm text-[#29231F]/80 font-sans font-light max-w-2xl mx-auto leading-relaxed">
            Connect directly with interior designers Koyal Garud and Kunal Garud at our studio on College Road, Nashik to review your floor plan and design scope.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#72563F] hover:bg-[#29231F] text-[#F5F1E9] text-xs uppercase tracking-widest font-sans font-semibold transition-colors rounded-xs flex items-center justify-center space-x-2"
            >
              <span>Schedule Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="w-full sm:w-auto px-8 py-3.5 border border-[#72563F]/50 hover:border-[#29231F] text-[#29231F] text-xs uppercase tracking-wider font-sans font-medium transition-colors"
            >
              View Services &amp; Packages
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
