import React, { useState, useEffect } from 'react';
import { getPublishedProjects } from '../services/projectsService';
import type { Project, SiteSettings } from '../types';
import { ArrowUpRight, Sparkles, Filter } from 'lucide-react';

interface PortfolioPageProps {
  onOpenProject: (project: Project) => void;
  onOpenEnquiry: (prefillType?: string) => void;
  onNavigate: (path: string) => void;
  settings?: SiteSettings;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onOpenProject,
  onOpenEnquiry,
  onNavigate,
}) => {
  const [projectsList, setProjectsList] = useState<Project[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    const fetchProjects = async () => {
      try {
        const liveProjects = await getPublishedProjects();
        if (isMounted) {
          setProjectsList(liveProjects || []);
          setIsLoading(false);
        }
      } catch (err) {
        console.warn('Could not load live projects:', err);
        if (isMounted) {
          setProjectsList([]);
          setIsLoading(false);
        }
      }
    };

    fetchProjects();

    const handleUpdated = () => {
      fetchProjects();
    };

    window.addEventListener('kk_projects_updated', handleUpdated);
    return () => {
      isMounted = false;
      window.removeEventListener('kk_projects_updated', handleUpdated);
    };
  }, []);

  const categories = ['All', 'Residential', 'Living & Dining', 'Penthouse', 'Commercial', 'Bespoke'];

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsList
      : projectsList.filter((p) => p.category === selectedCategory);

  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-[#FAF8F5] text-[#26201C] min-h-screen">
      {/* Background Plaster Texture */}
      <div className="absolute inset-0 bg-plaster opacity-60 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Page Header */}
        <div className="flex items-center space-x-2.5 text-xs tracking-[0.24em] uppercase font-sans text-[#686F58] mb-6 pb-4 border-b border-[#DCD3C5]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B46B4E]" />
          <span>Curated Works &bull; Architectural Archives</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#DCD3C5]">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#26201C] leading-[1.12] tracking-tight">
              Selected Works &amp; Monographs
            </h1>
            <p className="font-sans text-base sm:text-lg text-[#26201C]/80 font-light leading-relaxed">
              Explore our curation of private residences, living pavilions, and bespoke joinery commissions.
            </p>
          </div>

          <div className="text-right hidden sm:block">
            <span className="font-mono text-xs text-[#686F58]">
              ARCHIVE &bull; {filteredProjects.length} {filteredProjects.length === 1 ? 'COMMISSION' : 'COMMISSIONS'}
            </span>
          </div>
        </div>

        {/* Category Filter Pills (Decora & Studio Arc minimal styling) */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-16 pb-4 border-b border-[#DCD3C5]/70">
          <div className="flex items-center space-x-2 text-xs uppercase tracking-wider font-sans text-[#686F58] mr-2">
            <Filter className="w-3.5 h-3.5 text-[#B46B4E]" />
            <span>Category:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs uppercase tracking-wider font-sans transition-all duration-300 rounded-xs border ${
                selectedCategory === cat
                  ? 'bg-[#26201C] text-[#FAF8F5] border-[#26201C] shadow-xs'
                  : 'bg-white/60 text-[#26201C]/70 border-[#DCD3C5] hover:border-[#B46B4E] hover:text-[#26201C]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="py-20 text-center space-y-4">
            <div className="w-8 h-8 border-2 border-[#B46B4E] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs uppercase tracking-widest font-sans text-[#686F58]">
              Loading studio archives...
            </p>
          </div>
        )}

        {/* Empty State / Commissions in Preparation */}
        {!isLoading && filteredProjects.length === 0 && (
          <div className="my-10 py-16 px-6 sm:px-14 border border-[#DCD3C5] bg-white/70 text-center max-w-3xl mx-auto space-y-6 shadow-xs rounded-xs">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#DCD3C5] text-[#B46B4E] mx-auto bg-[#FAF8F5]">
              <span className="font-serif italic text-lg">&sect;</span>
            </div>
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#686F58] font-medium">
                Atelier Archives &bull; Selected Works
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#26201C] font-normal">
                {selectedCategory === 'All'
                  ? 'Commissions in Preparation'
                  : `No ${selectedCategory} Projects Catalogued Yet`}
              </h3>
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#26201C]/75 font-light leading-relaxed max-w-xl mx-auto">
              {selectedCategory === 'All'
                ? 'Our portfolio of private residential and commercial environments is currently being catalogued. Prospective clients are invited to review architectural dossiers, physical material boards, and joinery details during an atelier consultation.'
                : `Currently, no commissions are published under the ${selectedCategory} category. Please view all works or schedule an atelier discovery to discuss a tailored commission.`}
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onOpenEnquiry('Portfolio Archive Consultation')}
                className="inline-block px-7 py-3 bg-[#26201C] text-[#FAF8F5] text-xs uppercase tracking-widest font-sans hover:bg-[#B46B4E] transition-all duration-300 rounded-xs shadow-xs"
              >
                Request Studio Consultation
              </button>
              {selectedCategory !== 'All' && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All')}
                  className="px-6 py-3 border border-[#DCD3C5] text-xs uppercase tracking-wider font-sans text-[#26201C] hover:border-[#26201C] transition-colors"
                >
                  View All Projects
                </button>
              )}
            </div>
            <p className="text-[11px] font-sans text-[#26201C]/50 pt-2">
              Private project viewings and architectural dossiers available by appointment upon consultation.
            </p>
          </div>
        )}

        {/* Grid of Projects */}
        {!isLoading && filteredProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 mb-24">
            {filteredProjects.map((project, idx) => (
              <article
                key={project.id}
                onClick={() => onOpenProject(project)}
                className="group cursor-pointer bg-white/70 border border-[#DCD3C5] hover:border-[#B46B4E] transition-all duration-500 rounded-xs shadow-xs flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Project Image Frame */}
                  <div className="relative h-72 sm:h-80 overflow-hidden bg-[#DCD3C5]/30">
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover filter brightness-[0.98] group-hover:scale-103 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute top-3 left-3 bg-[#FAF8F5]/92 backdrop-blur-xs px-2.5 py-1 border border-[#26201C]/10 text-[10px] uppercase font-sans tracking-widest text-[#26201C]">
                      {project.category}
                    </div>
                    {project.year && (
                      <div className="absolute top-3 right-3 bg-[#26201C]/80 text-[#FAF8F5] text-[10px] font-mono px-2 py-0.5">
                        {project.year}
                      </div>
                    )}
                  </div>

                  {/* Project Details */}
                  <div className="p-6 space-y-3">
                    {(project.location || project.area) && (
                      <div className="flex items-center justify-between text-[11px] font-sans text-[#686F58]">
                        <span>{project.location}</span>
                        {project.area && <span>{project.area}</span>}
                      </div>
                    )}

                    <h3 className="font-serif text-2xl text-[#26201C] group-hover:text-[#B46B4E] transition-colors leading-snug">
                      {project.title}
                    </h3>

                    {project.tagline && (
                      <p className="font-serif italic text-xs text-[#26201C]/75 line-clamp-2">
                        &ldquo;{project.tagline}&rdquo;
                      </p>
                    )}

                    <p className="text-xs text-[#26201C]/70 font-sans font-light leading-relaxed line-clamp-3 pt-1">
                      {project.shortOverview || project.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 border-t border-[#DCD3C5]/50 flex items-center justify-between">
                  <span className="text-[10px] tracking-widest uppercase font-sans text-[#686F58]">
                    Dossier {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="flex items-center space-x-1.5 text-xs font-sans uppercase tracking-wider text-[#26201C] group-hover:text-[#B46B4E] transition-colors font-medium">
                    <span>Explore Work</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#B46B4E]" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Bottom Banner */}
        <div className="relative overflow-hidden bg-[#1F1B18] text-[#FAF8F5] p-10 sm:p-14 rounded-xs border border-[#FAF8F5]/10 shadow-lg text-center space-y-6">
          <span className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.22em] font-sans text-[#BAA27E] font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#B46B4E]" />
            <span>Private Viewing</span>
          </span>

          <h3 className="font-serif text-3xl sm:text-4xl font-light text-white max-w-2xl mx-auto leading-snug">
            Request an in-person viewing of our private client monographs.
          </h3>

          <p className="text-xs sm:text-sm text-[#FAF8F5]/70 font-sans font-light max-w-xl mx-auto leading-relaxed">
            Due to privacy agreements with select homeowners, not all residential commissions are published online. Visit our atelier to review complete architectural sets.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenEnquiry('Private Portfolio Viewing')}
              className="px-8 py-3.5 bg-[#B46B4E] hover:bg-white text-white hover:text-[#1F1B18] text-xs uppercase tracking-widest font-sans font-medium transition-all duration-300 rounded-xs shadow-xs flex items-center space-x-2"
            >
              <span>Schedule Private Review</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-7 py-3.5 border border-[#FAF8F5]/25 hover:border-white text-white text-xs uppercase tracking-wider font-sans font-medium transition-colors"
            >
              Contact Studio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
