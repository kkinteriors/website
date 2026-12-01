import React, { useState, useMemo } from 'react';
import type { Project, SiteSettings } from '../types';
import { ThreeCircularGalleryPrototype } from '../components/ThreeCircularGalleryPrototype';
import {
  ArrowUpRight,
  MapPin,
  Maximize2,
  Eye,
  Building,
  Home as HomeIcon,
  FileText,
  AlertTriangle,
} from 'lucide-react';

interface PortfolioPageProps {
  onOpenProject: (project: Project) => void;
  onOpenEnquiry: (prefillType?: string) => void;
  onNavigate: (path: string) => void;
  settings?: SiteSettings;
  projects?: Project[];
  isLoading?: boolean;
  loadError?: string | null;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onOpenProject,
  onOpenEnquiry,
  onNavigate,
  projects: propProjects,
  isLoading = false,
  loadError = null,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'Residential' | 'Commercial'>('All');

  const allProjects = useMemo(() => {
    return propProjects ?? [];
  }, [propProjects]);

  const filteredProjects = useMemo(() => {
    if (selectedFilter === 'All') return allProjects;
    return allProjects.filter((p) => p.category === selectedFilter);
  }, [allProjects, selectedFilter]);

  const residentialCount = useMemo(
    () => allProjects.filter((p) => p.category === 'Residential').length,
    [allProjects]
  );

  const commercialCount = useMemo(
    () => allProjects.filter((p) => p.category === 'Commercial').length,
    [allProjects]
  );

  return (
    <div className="pt-[72px] sm:pt-[76px] pb-24 bg-[#F5F1E9] text-[#29231F] min-h-screen relative">
      {/* Subtle Plaster Texture */}
      <div className="absolute inset-0 bg-plaster opacity-50 pointer-events-none" />

      {loadError && (
        <div className="relative z-20 max-w-4xl mx-auto px-6 pt-8">
          <div className="p-4 bg-red-50 border border-red-200 text-red-900 text-xs font-sans flex items-center gap-2.5 rounded-xs">
            <AlertTriangle className="w-4 h-4 text-red-700 shrink-0" />
            <span>{loadError}</span>
          </div>
        </div>
      )}

      {isLoading && allProjects.length === 0 ? (
        <section className="relative z-10 w-full px-6 sm:px-12 lg:px-20 xl:px-24 py-24 text-center">
          <p className="font-serif text-xl text-[#29231F]/80">
            Loading live portfolio commissions from KK Interiors archive...
          </p>
        </section>
      ) : (
        <>
          {/* 1. IMMERSIVE 3D CURVED ARCHITECTURAL EXHIBITION */}
          <ThreeCircularGalleryPrototype
            projects={allProjects}
            onOpenProject={onOpenProject}
            title="Circular Museum Rotunda Exhibition"
            subtitle="Curved museum promenade displaying authentic residential and commercial spaces on sculpted gallery walls."
            sectionNumber="01"
            totalPortfolioCount={allProjects.length}
          />
        </>
      )}

      {/* 2. COMPLETE 13-COMMISSION ARCHITECTURAL ARCHIVE */}
      <section id="full-archive" className="relative z-10 w-full px-6 sm:px-12 lg:px-20 xl:px-24 mt-16 sm:mt-24">
        <div className="border-b border-[#E8DFD1] pb-6 mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center space-x-2 text-xs tracking-[0.22em] uppercase font-sans text-[#72563F] font-semibold">
              <span className="w-6 h-px bg-[#72563F]" />
              <span>Section 02 &bull; Complete Studio Archive ({allProjects.length} Official Commissions)</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#29231F] leading-tight">
              Residential &amp; Commercial Portfolio
            </h2>
            <p className="text-xs sm:text-sm font-sans text-[#29231F]/70 font-light max-w-2xl">
              Every project from the KK Interior Design Studio company profile, organized clearly across {residentialCount} residential and {commercialCount} commercial commissions.
            </p>
          </div>

          {/* Discipline Tabs */}
          <div className="flex flex-wrap items-center bg-[#FAF8F5] p-1 rounded-xs border border-[#E8DFD1] shrink-0 self-start lg:self-end">
            <button
              type="button"
              onClick={() => setSelectedFilter('All')}
              className={`px-3.5 py-1.5 text-xs font-sans uppercase tracking-wider rounded-xs transition-all flex items-center space-x-1.5 ${
                selectedFilter === 'All'
                  ? 'bg-[#72563F] text-[#F5F1E9] font-semibold'
                  : 'text-[#29231F]/75 hover:text-[#29231F]'
              }`}
            >
              <span>All Commissions</span>
              <span className="font-mono text-[10px] opacity-80">({allProjects.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedFilter('Residential')}
              className={`px-3.5 py-1.5 text-xs font-sans uppercase tracking-wider rounded-xs transition-all flex items-center space-x-1.5 ${
                selectedFilter === 'Residential'
                  ? 'bg-[#72563F] text-[#F5F1E9] font-semibold'
                  : 'text-[#29231F]/75 hover:text-[#29231F]'
              }`}
            >
              <HomeIcon className="w-3.5 h-3.5" />
              <span>Residential</span>
              <span className="font-mono text-[10px] opacity-80">({residentialCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedFilter('Commercial')}
              className={`px-3.5 py-1.5 text-xs font-sans uppercase tracking-wider rounded-xs transition-all flex items-center space-x-1.5 ${
                selectedFilter === 'Commercial'
                  ? 'bg-[#72563F] text-[#F5F1E9] font-semibold'
                  : 'text-[#29231F]/75 hover:text-[#29231F]'
              }`}
            >
              <Building className="w-3.5 h-3.5" />
              <span>Commercial</span>
              <span className="font-mono text-[10px] opacity-80">({commercialCount})</span>
            </button>
          </div>
        </div>

        {/* Architectural Museum Frames Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => {
            const isArchival = project.isArchivalRecord || project.id === 'project-gp-infra';

            if (isArchival) {
              // Honest studio ledger presentation for GP Infra — never displays an empty or fake photo frame
              return (
                <article
                  key={project.id}
                  onClick={() => onOpenProject(project)}
                  className="bg-[#FAF8F5] border border-[#A68B62]/60 p-6 rounded-[2px] hover:border-[#72563F] transition-colors cursor-pointer flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-[#E8DFD1]">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#72563F] font-semibold">
                        Archive Entry {(idx + 1).toString().padStart(2, '0')} &bull; {project.category}
                      </span>
                      <span className="px-2 py-0.5 bg-[#72563F]/10 text-[#72563F] border border-[#72563F]/25 text-[10px] font-mono uppercase tracking-wider">
                        Photography Pending
                      </span>
                    </div>

                    <div className="p-4 bg-white border border-[#E8DFD1] space-y-2">
                      <div className="flex items-center space-x-2 text-xs font-mono text-[#A68B62] uppercase tracking-wider">
                        <FileText className="w-4 h-4 shrink-0" />
                        <span>Official Studio Profile Commission</span>
                      </div>
                      <h3 className="font-serif text-2xl text-[#29231F] font-normal">
                        {project.title}
                      </h3>
                      <p className="text-xs text-[#72563F] font-sans">
                        {project.location}
                      </p>
                    </div>

                    <p className="text-xs text-[#29231F]/80 font-sans font-light leading-relaxed">
                      {project.missingInformationNote ||
                        'Listed in the KK Interior Design Studio company profile (Pages 5 & 43). Detailed project photography and location specifications require studio confirmation.'}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E8DFD1] flex items-center justify-between text-xs font-sans text-[#72563F] font-semibold">
                    <span>View Archival Record</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#A68B62]" />
                  </div>
                </article>
              );
            }

            return (
              <article
                key={project.id}
                onClick={() => onOpenProject(project)}
                className="bg-white border border-[#29231F]/80 p-3 rounded-[2px] hover:border-[#72563F] transition-colors cursor-pointer group flex flex-col justify-between"
              >
                {/* Crisp Architectural Matting & Image Frame */}
                <div>
                  <div className="bg-[#FAF8F5] p-2.5 border border-[#E8DFD1]">
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#ECE6DA]">
                      <img
                        src={project.heroImage}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                      />
                    </div>
                  </div>

                  {/* Placard Copy */}
                  <div className="px-2 pt-4 pb-2 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#72563F]">
                      <span>WORK {(idx + 1).toString().padStart(2, '0')}</span>
                      <span className="uppercase tracking-wider">{project.category}</span>
                    </div>

                    <h3 className="font-serif text-xl text-[#29231F] group-hover:text-[#72563F] transition-colors leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-xs text-[#72563F] font-sans font-medium flex items-center space-x-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#A68B62] shrink-0" />
                      <span className="truncate">{project.location}</span>
                    </p>

                    <p className="text-xs text-[#29231F]/70 font-sans line-clamp-2 leading-relaxed">
                      {project.tagline || project.shortOverview}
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
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. STUDIO CONSULTATION BANNER */}
      <div className="relative z-10 w-full px-6 sm:px-12 lg:px-20 xl:px-24 mt-16 sm:mt-20">
        <div className="bg-[#29231F] text-[#F5F1E9] p-10 sm:p-14 rounded-xs border border-[#E8DFD1]/20 text-center space-y-5">
          <span className="inline-block text-xs uppercase tracking-[0.22em] font-sans text-[#A68B62] font-semibold">
            Private Studio Consultation &bull; Nashik Atelier
          </span>

          <h3 className="font-serif text-3xl sm:text-4xl font-light text-white max-w-3xl mx-auto leading-snug">
            Review Complete 2D Drawings, 3D Visualizations &amp; Material Specifications in Person
          </h3>

          <p className="text-sm text-[#E8DFD1]/85 font-sans font-light max-w-2xl mx-auto leading-relaxed">
            Meet interior designers Koyal Garud and Kunal Garud at 15, 2nd Floor, SK Open Mall, College Road, Nashik to discuss your residential or commercial space.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenEnquiry('Portfolio Consultation')}
              className="px-8 py-3.5 bg-[#72563F] hover:bg-[#F5F1E9] text-[#F5F1E9] hover:text-[#29231F] text-xs uppercase tracking-widest font-sans font-semibold transition-colors rounded-xs flex items-center space-x-2"
            >
              <span>Schedule Studio Meeting</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-8 py-3.5 border border-[#E8DFD1]/40 hover:border-white text-[#F5F1E9] text-xs uppercase tracking-wider font-sans font-medium transition-colors"
            >
              Contact Studio Office
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
