import type { FC } from 'react';
import type { Project } from '../types';
import { ArrowRight, ArrowUpRight, Eye, MapPin, Maximize2 } from 'lucide-react';

interface HomeFeaturedProjectsProps {
  projects: Project[];
  onOpenProject: (project: Project) => void;
  onNavigate: (path: string) => void;
}

export const HomeFeaturedProjects: FC<HomeFeaturedProjectsProps> = ({
  projects,
  onOpenProject,
  onNavigate,
}) => (
  <section
    id="projects"
    className="border-t border-[#E8DFD1] bg-[#FAF8F5] px-6 py-16 sm:px-12 sm:py-24 lg:px-20 xl:px-24"
  >
    <div className="mx-auto w-full max-w-[1440px]">
      <div className="mb-10 flex flex-col gap-4 border-b border-[#E8DFD1] pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 flex items-center space-x-2 text-xs font-sans font-semibold uppercase tracking-[0.2em] text-[#72563F]">
            <span className="h-px w-5 bg-[#72563F]" />
            <span>Selected commissions</span>
          </div>
          <h2 className="font-serif text-3xl font-light text-[#29231F] sm:text-4xl">
            Projects, first.
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('/portfolio')}
          className="group inline-flex items-center gap-2 self-start text-xs font-sans font-semibold uppercase tracking-wider text-[#72563F] hover:text-[#29231F] sm:self-end"
        >
          View all 13 profile works
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
        {projects.map((project, index) => (
          <article
            key={project.id}
            className="group flex flex-col border border-[#E8DFD1] bg-white p-3 transition-colors hover:border-[#72563F]"
          >
            <button
              type="button"
              onClick={() => onOpenProject(project)}
              className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8624B]"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#ECE6DA]">
                <img
                  src={project.heroImage}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
              </div>
              <div className="space-y-2 px-2 pb-3 pt-4">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#72563F]">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <span>{project.category}</span>
                </div>
                <h3 className="font-serif text-2xl leading-snug text-[#29231F] transition-colors group-hover:text-[#72563F]">
                  {project.title}
                </h3>
                <p className="flex items-center gap-1.5 text-xs font-medium text-[#72563F]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#A68B62]" />
                  <span className="truncate">{project.location}</span>
                </p>
                <p className="line-clamp-2 text-sm leading-relaxed text-[#29231F]/70">
                  {project.tagline || project.shortOverview}
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-[#E8DFD1] px-2 pt-3 text-xs font-semibold text-[#72563F]">
                <span className="inline-flex items-center gap-1.5">
                  <Eye className="h-3.5 w-3.5 text-[#A68B62]" />
                  Inspect project
                </span>
                <Maximize2 className="h-3.5 w-3.5 text-[#A68B62]" />
              </div>
            </button>
          </article>
        ))}
      </div>

      <div className="relative mt-10 flex flex-col gap-6 overflow-hidden border border-[#20231F]/15 bg-[#E8ECDD] p-8 text-[#20231F] sm:p-10 md:flex-row md:items-center md:justify-between">
        <div className="pointer-events-none absolute -right-8 -top-20 h-72 w-72 rounded-full border border-[#B8624B]/25" />
        <div className="pointer-events-none absolute -right-1 -top-12 h-56 w-56 rounded-full border border-[#B8624B]/25" />
        <div className="relative max-w-2xl space-y-2">
          <span className="block text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-[#8D4B3B]">
            The Studio Atlas · Nashik, Mumbai &amp; Thane
          </span>
          <h3 className="font-serif text-2xl font-light leading-tight text-[#20231F] sm:text-3xl">
            A living map of the spaces we have shaped.
          </h3>
          <p className="text-xs font-sans font-light leading-relaxed text-[#42463E] sm:text-sm">
            Filter real commissions by place and project type, then open the stories, materials,
            and details behind each one.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('/portfolio')}
          className="relative z-10 inline-flex shrink-0 items-center justify-center gap-2 bg-[#20231F] px-7 py-3.5 text-xs font-sans font-semibold uppercase tracking-widest text-white transition-colors hover:bg-[#B8624B]"
        >
          Explore the atlas
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  </section>
);
