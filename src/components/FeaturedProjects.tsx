import React, { useState, useEffect } from 'react';
import { getPublishedProjects } from '../services/projectsService';
import type { Project } from '../types';
import { ArrowUpRight } from 'lucide-react';

interface FeaturedProjectsProps {
  onOpenProject: (project: Project) => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onOpenProject }) => {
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

    const handleCategoryFilter = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setSelectedCategory(customEvent.detail);
      }
    };

    window.addEventListener('kk_projects_updated', handleUpdated);
    window.addEventListener('kk_filter_category', handleCategoryFilter);
    return () => {
      isMounted = false;
      window.removeEventListener('kk_projects_updated', handleUpdated);
      window.removeEventListener('kk_filter_category', handleCategoryFilter);
    };
  }, []);

  const categories = ['All', 'Residential', 'Living & Dining', 'Penthouse', 'Commercial', 'Bespoke'];

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsList
      : projectsList.filter((p) => p.category === selectedCategory);

  // Extract individual projects for editorial layout assignment
  const p1 = filteredProjects[0];
  const p2 = filteredProjects[1];
  const p3 = filteredProjects[2];
  const p4 = filteredProjects[3];
  const p5 = filteredProjects[4];
  const p6 = filteredProjects[5];
  const additionalProjects = filteredProjects.slice(6);

  return (
    <section id="projects" className="py-24 sm:py-32 bg-[#FAF8F5] text-[#26201C] relative overflow-hidden">
      {/* Background Plaster Texture */}
      <div className="absolute inset-0 bg-plaster opacity-60 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Editorial Section Header (Synthesized from Ref 1 & 2) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-6 border-b border-[#DCD3C5]">
          <div>
            <div className="flex items-center space-x-2.5 text-xs tracking-[0.2em] uppercase font-sans text-[#686F58] mb-3 font-medium">
              <span className="w-5 h-px bg-[#B46B4E]" />
              <span>Section 03 &bull; Selected Works &amp; Portfolio</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#26201C] leading-tight">
              Curated Portfolio &amp; Dossiers
            </h2>
          </div>

          <div className="mt-4 md:mt-0 max-w-sm">
            <p className="font-sans text-xs sm:text-sm text-[#26201C]/75 font-light leading-relaxed">
              An architectural curation of private residences, coastal retreats, and contemporary urban spaces.
            </p>
          </div>
        </div>

        {/* Category Filter Pills (Minimal architectural tabs) */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-6 mb-16 pb-3 border-b border-[#DCD3C5]/70">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs tracking-wider uppercase font-sans py-1 transition-all duration-300 relative ${
                selectedCategory === cat
                  ? 'text-[#26201C] font-semibold'
                  : 'text-[#26201C]/55 hover:text-[#26201C] font-normal'
              }`}
            >
              {cat}
              {selectedCategory === cat && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#B46B4E]" />
              )}
            </button>
          ))}
        </div>

        {/* CASE 1: PORTFOLIO IS EMPTY (UNDERSTATED ARCHITECTURAL EMPTY STATE) */}
        {!isLoading && projectsList.length === 0 ? (
          <div className="my-10 py-16 px-6 sm:px-14 border border-[#DCD3C5] bg-white/70 text-center max-w-3xl mx-auto space-y-6 shadow-xs rounded-xs">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#DCD3C5] text-[#B46B4E] mx-auto bg-[#FAF8F5]">
              <span className="font-serif italic text-lg">&sect;</span>
            </div>
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#686F58] font-medium">
                Atelier Archives &bull; Selected Works
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#26201C] font-normal">
                Commissions in Preparation
              </h3>
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#26201C]/75 font-light leading-relaxed max-w-xl mx-auto">
              Our portfolio of private residential and commercial environments is currently being catalogued. Prospective clients are invited to review architectural dossiers, physical material boards, and joinery details during an atelier consultation.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#contact"
                className="inline-block px-7 py-3 bg-[#26201C] text-[#FAF8F5] text-xs uppercase tracking-widest font-sans hover:bg-[#B46B4E] transition-all duration-300 rounded-xs shadow-xs"
              >
                Request Studio Consultation
              </a>
            </div>
            <p className="text-[11px] font-sans text-[#26201C]/50 pt-2">
              Private project viewings and architectural dossiers available by appointment upon consultation.
            </p>
          </div>
        ) : selectedCategory !== 'All' ? (
          /* CASE 2: FILTERED BY SPECIFIC CATEGORY */
          filteredProjects.length === 0 ? (
            <div className="my-10 py-14 px-6 border border-[#DCD3C5] bg-white/70 text-center max-w-xl mx-auto space-y-4 rounded-xs shadow-xs">
              <p className="font-serif text-lg text-[#26201C]">
                No commissions catalogued under &ldquo;{selectedCategory}&rdquo; at this time.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="text-xs uppercase tracking-wider font-sans text-[#B46B4E] hover:text-[#26201C] underline underline-offset-4"
              >
                View All Works
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => onOpenProject(project)}
                  className="group cursor-pointer space-y-3.5 bg-white/60 p-4 border border-[#DCD3C5] hover:border-[#B46B4E] transition-all duration-300 rounded-xs shadow-xs"
                >
                  <div className="relative h-64 sm:h-72 overflow-hidden bg-[#DCD3C5]/30 rounded-xs">
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover filter brightness-[0.98] group-hover:scale-102 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute top-3 right-3 bg-[#FAF8F5]/90 text-[#26201C] text-[10px] tracking-wider uppercase font-sans px-2.5 py-1 border border-[#DCD3C5]">
                      {project.category}
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <h3 className="font-serif text-xl text-[#26201C] group-hover:text-[#B46B4E] transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#686F58] group-hover:text-[#B46B4E] transition-colors" />
                  </div>
                  {project.location && (
                    <p className="text-xs text-[#26201C]/65 font-sans">{project.location}</p>
                  )}
                </article>
              ))}
            </div>
          )
        ) : (
          /* CASE 3: ALL CATEGORIES WITH ART-DIRECTED ARCHITECTURAL MAGAZINE SPREADS */
          <div className="space-y-24 sm:space-y-32">
            {/* SPREAD 1: LEAD MONOGRAPH HERO SPREAD (Project 1) */}
            {p1 && (
              <article
                onClick={() => onOpenProject(p1)}
                className="group cursor-pointer space-y-5"
              >
                <div className="flex items-center justify-between text-xs font-mono text-[#686F58] pb-2 border-b border-[#DCD3C5]">
                  <span>PLATE 01 &bull; {p1.category.toUpperCase()} MONOGRAPH</span>
                  <span>{p1.location || p1.year}</span>
                </div>

                <div className="relative h-[380px] sm:h-[520px] md:h-[620px] overflow-hidden bg-[#DCD3C5]/30 border border-[#26201C]/10 shadow-[0_12px_40px_rgba(38,32,28,0.06)] rounded-xs">
                  <img
                    src={p1.heroImage}
                    alt={p1.title}
                    loading="lazy"
                    className="w-full h-full object-cover filter brightness-[0.98] group-hover:scale-101 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-[#FAF8F5]/92 backdrop-blur-xs px-3.5 py-1.5 border border-[#26201C]/10">
                    <span className="font-sans text-[10px] tracking-widest uppercase text-[#26201C]">
                      {p1.category} &bull; {p1.year}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline pt-2">
                  <div className="md:col-span-7">
                    <h3 className="font-serif text-3xl sm:text-4xl text-[#26201C] group-hover:text-[#B46B4E] transition-colors">
                      {p1.title}
                    </h3>
                    <p className="font-serif italic text-base text-[#26201C]/75 mt-2">
                      &ldquo;{p1.tagline}&rdquo;
                    </p>
                  </div>
                  <div className="md:col-span-5 md:text-right">
                    {p1.area && (
                      <span className="text-xs uppercase tracking-wider font-sans text-[#686F58] block">
                        Scope &bull; {p1.area}
                      </span>
                    )}
                    <div className="mt-3 inline-flex items-center space-x-1.5 text-xs font-sans uppercase tracking-wider text-[#26201C] group-hover:text-[#B46B4E] transition-colors font-medium">
                      <span>View Monograph &amp; Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#B46B4E]" />
                    </div>
                  </div>
                </div>
              </article>
            )}

            {/* SPREAD 2: ARCHITECTURAL DIPTYCH (Projects 2 & 3) */}
            {p2 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start pt-6">
                {/* Left: Tall Dramatic Portrait Frame */}
                <article
                  onClick={() => onOpenProject(p2)}
                  className={`${p3 ? 'lg:col-span-6' : 'lg:col-span-8'} group cursor-pointer space-y-3.5`}
                >
                  <div className="flex items-center justify-between text-xs font-mono text-[#686F58] pb-2 border-b border-[#DCD3C5]">
                    <span>PLATE 02 &bull; {p2.category.toUpperCase()}</span>
                    <span>{p2.location ? p2.location.split(',')[0] : p2.year}</span>
                  </div>

                  <div className="relative h-[420px] sm:h-[540px] overflow-hidden bg-[#DCD3C5]/30 border border-[#26201C]/10 rounded-xs shadow-xs">
                    <img
                      src={p2.heroImage}
                      alt={p2.title}
                      loading="lazy"
                      className="w-full h-full object-cover filter brightness-[0.98] group-hover:scale-102 transition-transform duration-700 ease-out"
                    />
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] uppercase tracking-wider font-sans text-[#686F58] font-medium">
                      {p2.category} &bull; {p2.area}
                    </span>
                    <h3 className="font-serif text-2xl text-[#26201C] group-hover:text-[#B46B4E] transition-colors">
                      {p2.title}
                    </h3>
                    <p className="font-serif italic text-sm text-[#26201C]/75">
                      &ldquo;{p2.tagline}&rdquo;
                    </p>
                    <div className="pt-1 flex items-center space-x-1.5 text-xs font-sans uppercase tracking-wider text-[#26201C] font-medium">
                      <span>Explore Dossier</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#B46B4E]" />
                    </div>
                  </div>
                </article>

                {/* Right: Offset Horizontal Frame with Whitespace */}
                {p3 && (
                  <article
                    onClick={() => onOpenProject(p3)}
                    className="lg:col-span-6 lg:pt-20 group cursor-pointer space-y-3.5"
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-[#686F58] pb-2 border-b border-[#DCD3C5]">
                      <span>PLATE 03 &bull; {p3.category.toUpperCase()}</span>
                      <span>{p3.location.split(',')[0]}</span>
                    </div>

                    <div className="relative h-[320px] sm:h-[420px] overflow-hidden bg-[#DCD3C5]/30 border border-[#26201C]/10 rounded-xs shadow-xs">
                      <img
                        src={p3.heroImage}
                        alt={p3.title}
                        loading="lazy"
                        className="w-full h-full object-cover filter brightness-[0.98] group-hover:scale-102 transition-transform duration-700 ease-out"
                      />
                    </div>

                    <div className="space-y-1.5 pt-1 max-w-md">
                      <span className="text-[10px] uppercase tracking-wider font-sans text-[#686F58] font-medium">
                        {p3.category} &bull; {p3.area}
                      </span>
                      <h3 className="font-serif text-2xl text-[#26201C] group-hover:text-[#B46B4E] transition-colors">
                        {p3.title}
                      </h3>
                      <p className="font-serif italic text-sm text-[#26201C]/75">
                        &ldquo;{p3.tagline}&rdquo;
                      </p>
                      <div className="pt-1 flex items-center space-x-1.5 text-xs font-sans uppercase tracking-wider text-[#26201C] font-medium">
                        <span>Explore Dossier</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#B46B4E]" />
                      </div>
                    </div>
                  </article>
                )}
              </div>
            )}

            {/* SPREAD 3: WIDE PANORAMIC SPREAD (Project 4) */}
            {p4 && (
              <article
                onClick={() => onOpenProject(p4)}
                className="group cursor-pointer space-y-4"
              >
                <div className="flex items-center justify-between text-xs font-mono text-[#686F58] pb-2 border-b border-[#DCD3C5]">
                  <span>PLATE 04 &bull; {p4.category.toUpperCase()}</span>
                  <span>{p4.location}</span>
                </div>

                <div className="relative h-[300px] sm:h-[400px] md:h-[460px] overflow-hidden bg-[#DCD3C5]/30 border border-[#26201C]/10 rounded-xs shadow-xs">
                  <img
                    src={p4.heroImage}
                    alt={p4.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center filter brightness-[0.98] group-hover:scale-101 transition-transform duration-700 ease-out"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline pt-2">
                  <div className="md:col-span-6">
                    <span className="text-[10px] uppercase tracking-wider font-sans text-[#686F58] font-medium">
                      {p4.category} &bull; {p4.area}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#26201C] group-hover:text-[#B46B4E] transition-colors mt-1">
                      {p4.title}
                    </h3>
                  </div>
                  <div className="md:col-span-6 flex flex-col justify-between">
                    <p className="font-serif italic text-sm text-[#26201C]/75">
                      &ldquo;{p4.tagline}&rdquo;
                    </p>
                    <div className="pt-2 flex items-center space-x-2 text-xs font-sans uppercase tracking-wider text-[#26201C] font-medium">
                      <span>View Spatial Gallery</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#B46B4E]" />
                    </div>
                  </div>
                </div>
              </article>
            )}

            {/* SPREAD 4: OFFSET ASYMMETRIC PAIR (Projects 5 & 6) */}
            {p5 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                <article
                  onClick={() => onOpenProject(p5)}
                  className={`${p6 ? 'lg:col-span-7' : 'lg:col-span-8'} group cursor-pointer space-y-3.5`}
                >
                  <div className="flex items-center justify-between text-xs font-mono text-[#686F58] pb-2 border-b border-[#DCD3C5]">
                    <span>PLATE 05 &bull; {p5.category.toUpperCase()}</span>
                    <span>{p5.location.split(',')[0]}</span>
                  </div>

                  <div className="relative h-[340px] sm:h-[440px] overflow-hidden bg-[#DCD3C5]/30 border border-[#26201C]/10 rounded-xs shadow-xs">
                    <img
                      src={p5.heroImage}
                      alt={p5.title}
                      loading="lazy"
                      className="w-full h-full object-cover filter brightness-[0.98] group-hover:scale-102 transition-transform duration-700 ease-out"
                    />
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] uppercase tracking-wider font-sans text-[#686F58] font-medium">
                      {p5.category} &bull; {p5.area}
                    </span>
                    <h3 className="font-serif text-2xl text-[#26201C] group-hover:text-[#B46B4E] transition-colors">
                      {p5.title}
                    </h3>
                    <p className="font-serif italic text-sm text-[#26201C]/75">
                      &ldquo;{p5.tagline}&rdquo;
                    </p>
                  </div>
                </article>

                {p6 && (
                  <article
                    onClick={() => onOpenProject(p6)}
                    className="lg:col-span-5 lg:pt-14 group cursor-pointer space-y-3.5"
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-[#686F58] pb-2 border-b border-[#DCD3C5]">
                      <span>PLATE 06 &bull; {p6.category.toUpperCase()}</span>
                      <span>{p6.location.split(',')[0]}</span>
                    </div>

                    <div className="relative h-[290px] sm:h-[380px] overflow-hidden bg-[#DCD3C5]/30 border border-[#26201C]/10 rounded-xs shadow-xs">
                      <img
                        src={p6.heroImage}
                        alt={p6.title}
                        loading="lazy"
                        className="w-full h-full object-cover filter brightness-[0.98] group-hover:scale-102 transition-transform duration-700 ease-out"
                      />
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] uppercase tracking-wider font-sans text-[#686F58] font-medium">
                        {p6.category} &bull; {p6.area}
                      </span>
                      <h3 className="font-serif text-2xl text-[#26201C] group-hover:text-[#B46B4E] transition-colors">
                        {p6.title}
                      </h3>
                      <p className="font-serif italic text-sm text-[#26201C]/75">
                        &ldquo;{p6.tagline}&rdquo;
                      </p>
                    </div>
                  </article>
                )}
              </div>
            )}

            {/* ADDITIONAL PROJECTS (7th+ projects added via Client Admin Dashboard) */}
            {additionalProjects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-8 border-t border-[#DCD3C5]">
                {additionalProjects.map((project, idx) => (
                  <article
                    key={project.id}
                    onClick={() => onOpenProject(project)}
                    className="group cursor-pointer space-y-3.5"
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-[#686F58] pb-2 border-b border-[#DCD3C5]">
                      <span>PLATE 0{idx + 7} &bull; {project.category.toUpperCase()}</span>
                      <span>{project.location.split(',')[0]}</span>
                    </div>
                    <div className="relative h-72 sm:h-88 overflow-hidden bg-[#DCD3C5]/30 border border-[#26201C]/10 rounded-xs shadow-xs">
                      <img
                        src={project.heroImage}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover filter brightness-[0.98] group-hover:scale-102 transition-transform duration-700 ease-out"
                      />
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <h3 className="font-serif text-2xl text-[#26201C] group-hover:text-[#B46B4E] transition-colors">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 text-[#B46B4E]" />
                    </div>
                    <p className="font-serif italic text-sm text-[#26201C]/75">
                      &ldquo;{project.tagline || project.location}&rdquo;
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Structural Portfolio Footer Note */}
        <div className="mt-24 pt-6 border-t border-[#DCD3C5] flex flex-col sm:flex-row items-center justify-between text-xs text-[#26201C]/60 font-sans">
          <span>&bull; Curated monographs reflecting completed architectural commissions.</span>
          <span className="mt-2 sm:mt-0 font-serif italic text-[#26201C]/80">
            Private project viewings and drawings available upon consultation
          </span>
        </div>
      </div>
    </section>
  );
};
