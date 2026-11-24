import React, { useEffect, useState } from 'react';
import type { Project, Testimonial } from '../types';
import { getPublishedTestimonials } from '../services/testimonialsService';
import {
  X,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Calendar,
  Maximize2,
  Share2,
  Check,
  ZoomIn,
  Star,
} from 'lucide-react';

interface ProjectDetailsModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  allProjects: Project[];
  onDiscussProject: (projectTitle: string) => void;
}

export const ProjectDetailsModal: React.FC<ProjectDetailsModalProps> = ({
  project,
  onClose,
  onSelectProject,
  allProjects,
  onDiscussProject,
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{ url: string; caption: string } | null>(null);
  const [linkedReviews, setLinkedReviews] = useState<Testimonial[]>([]);

  useEffect(() => {
    if (!project) {
      setLinkedReviews([]);
      return;
    }
    let mounted = true;
    getPublishedTestimonials().then((all) => {
      if (mounted) {
        setLinkedReviews(all.filter((r) => r.projectId === project.id));
      }
    });
    return () => {
      mounted = false;
    };
  }, [project]);

  const handleCopyShareLink = () => {
    if (!project) return;
    const shareUrl = `${window.location.origin}/projects/${project.slug}`;
    navigator.clipboard?.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (!project) return;
      const currentIndex = allProjects.findIndex((p) => p.id === project.id);
      if (e.key === 'ArrowRight' && currentIndex < allProjects.length - 1) {
        onSelectProject(allProjects[currentIndex + 1]);
      }
      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        onSelectProject(allProjects[currentIndex - 1]);
      }
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onSelectProject, allProjects]);

  if (!project) return null;

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex justify-center p-0 sm:p-4 md:p-8 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div className="relative w-full max-w-6xl bg-[#FAF8F5] text-[#26201C] shadow-2xl flex flex-col my-auto min-h-screen sm:min-h-0 sm:max-h-[92vh] overflow-y-auto rounded-xs">
        {/* Sticky Header inside Modal */}
        <div className="sticky top-0 z-30 bg-[#FAF8F5]/95 backdrop-blur-md px-6 sm:px-10 py-4 border-b border-[#DCD3C5] flex items-center justify-between">
          <div className="flex items-center space-x-2.5 text-xs tracking-wider uppercase font-sans text-[#686F58]">
            <span className="font-serif italic text-base text-[#26201C]">Project Dossier</span>
            <span>&bull;</span>
            <span>{project.category}</span>
          </div>

          <div className="flex items-center space-x-2.5">
            <button
              type="button"
              onClick={handleCopyShareLink}
              title="Copy shareable project dossier URL"
              className="hidden sm:inline-flex items-center space-x-1.5 text-[11px] tracking-wider uppercase font-sans px-3 py-1.5 border border-[#DCD3C5] text-[#26201C] hover:border-[#B46B4E] transition-colors rounded-xs"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Share2 className="w-3.5 h-3.5 text-[#686F58]" />}
              <span>{copiedLink ? 'Link Copied' : 'Share'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onDiscussProject(project.title);
              }}
              className="hidden sm:inline-flex items-center space-x-1.5 text-xs tracking-wider uppercase font-sans px-3.5 py-1.5 bg-[#26201C] text-[#FAF8F5] hover:bg-[#B46B4E] transition-colors font-medium rounded-xs"
            >
              <span>Discuss Similar Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project modal"
              className="p-1.5 text-[#26201C]/70 hover:text-[#26201C] hover:bg-[#26201C]/5 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Main Content */}
        <div className="p-6 sm:p-10 md:p-12 space-y-10">
          {/* Project Title & Metadata Header */}
          <div>
            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-[#686F58] uppercase font-sans tracking-wider mb-2.5">
              {project.location && (
                <span className="flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#B46B4E]" />
                  <span>{project.location}</span>
                </span>
              )}
              {(project.completionDate || project.year) && (
                <span className="flex items-center space-x-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#B46B4E]" />
                  <span>{project.completionDate || project.year}</span>
                </span>
              )}
              {project.area && (
                <span className="flex items-center space-x-1.5">
                  <Maximize2 className="w-3.5 h-3.5 text-[#B46B4E]" />
                  <span>{project.area}</span>
                </span>
              )}
            </div>

            <h2 id="modal-project-title" className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#26201C] leading-tight">
              {project.title}
            </h2>
            <p className="mt-3 font-serif italic text-base sm:text-lg text-[#26201C]/75 max-w-2xl">
              &ldquo;{project.tagline}&rdquo;
            </p>
          </div>

          {/* Full-bleed Hero Visual */}
          <div className="relative w-full h-[320px] sm:h-[460px] md:h-[540px] overflow-hidden bg-[#DCD3C5]/30 border border-[#DCD3C5] rounded-xs shadow-xs">
            <img
              src={project.heroImage}
              alt={project.title}
              className="w-full h-full object-cover object-center filter brightness-[0.98]"
            />
          </div>

          {/* Architectural Overview & Concept Split */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 pt-4 border-t border-[#DCD3C5]">
            <div className="md:col-span-6 space-y-3">
              <h3 className="text-xs uppercase font-sans tracking-wider text-[#686F58] font-medium">
                Project Overview
              </h3>
              {project.shortOverview && (
                <p className="font-serif italic text-base text-[#26201C] leading-snug">
                  {project.shortOverview}
                </p>
              )}
              <p className="text-sm sm:text-base text-[#26201C]/80 font-sans font-light leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="md:col-span-6 space-y-3">
              <h3 className="text-xs uppercase font-sans tracking-wider text-[#686F58] font-medium">
                Concept &amp; Inspiration
              </h3>
              <p className="text-sm sm:text-base text-[#26201C]/80 font-sans font-light leading-relaxed">
                {project.concept}
              </p>

              {project.keyFeatures && project.keyFeatures.length > 0 && (
                <div className="pt-3 border-t border-[#DCD3C5]">
                  <h4 className="text-[11px] uppercase font-sans tracking-wider text-[#686F58] font-medium mb-2">
                    Key Design Features
                  </h4>
                  <ul className="space-y-1 text-xs sm:text-sm text-[#26201C]/85 font-sans">
                    {project.keyFeatures.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start space-x-2">
                        <Check className="w-3.5 h-3.5 text-[#B46B4E] mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Before & After Comparison (when uploaded) */}
          {(project.beforeImage || project.afterImage) && (
            <div className="pt-6 border-t border-[#DCD3C5]">
              <h3 className="text-xs uppercase font-sans tracking-wider text-[#686F58] font-medium mb-5">
                Before &amp; After Transformation
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {project.beforeImage && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        url: project.beforeImage!,
                        caption: `${project.title} — Before Transformation`,
                      })
                    }
                    className="group text-left space-y-1.5 focus:outline-none"
                  >
                    <div className="relative h-60 sm:h-72 overflow-hidden bg-[#DCD3C5]/30 border border-[#DCD3C5] rounded-xs">
                      <img
                        src={project.beforeImage}
                        alt={`${project.title} before transformation`}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      />
                      <span className="absolute top-2.5 left-2.5 text-[10px] font-mono uppercase bg-[#151210]/80 text-[#FAF8F5] px-2 py-0.5">
                        Before
                      </span>
                    </div>
                  </button>
                )}

                {project.afterImage && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        url: project.afterImage!,
                        caption: `${project.title} — After Completion`,
                      })
                    }
                    className="group text-left space-y-1.5 focus:outline-none"
                  >
                    <div className="relative h-60 sm:h-72 overflow-hidden bg-[#DCD3C5]/30 border border-[#B46B4E]/40 rounded-xs">
                      <img
                        src={project.afterImage}
                        alt={`${project.title} after completion`}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      />
                      <span className="absolute top-2.5 left-2.5 text-[10px] font-mono uppercase bg-[#B46B4E] text-[#FAF8F5] font-medium px-2 py-0.5">
                        After
                      </span>
                    </div>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Optional Transition Video */}
          {project.videoUrl && (
            <div className="pt-6 border-t border-[#DCD3C5]">
              <h3 className="text-xs uppercase font-sans tracking-wider text-[#686F58] font-medium mb-3.5">
                Project Transition Reel
              </h3>
              <div className="aspect-video w-full max-w-2xl bg-black overflow-hidden border border-[#DCD3C5] rounded-xs">
                <video
                  src={project.videoUrl}
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          )}

          {/* Material Palette Tags */}
          <div className="pt-5 border-t border-[#DCD3C5]">
            <h3 className="text-xs uppercase font-sans tracking-wider text-[#686F58] font-medium mb-3">
              Materials &amp; Finishes
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.materials.map((mat) => (
                <span
                  key={mat}
                  className="px-3 py-1 bg-white border border-[#DCD3C5] text-[#26201C] text-xs font-sans tracking-wider rounded-xs"
                >
                  {mat}
                </span>
              ))}
            </div>
          </div>

          {/* Gallery Imagery Grid */}
          <div className="pt-6 border-t border-[#DCD3C5]">
            <h3 className="text-xs uppercase font-sans tracking-wider text-[#686F58] font-medium mb-5">
              Gallery Perspectives (Click to Inspect)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {project.galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setLightboxImage(img)}
                  className="group text-left space-y-1.5 focus:outline-none"
                >
                  <div className="relative h-60 sm:h-72 overflow-hidden bg-[#DCD3C5]/30 border border-[#DCD3C5] rounded-xs">
                    <img
                      src={img.url}
                      alt={img.caption}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500 ease-out"
                    />
                    <span className="absolute bottom-2.5 right-2.5 p-1.5 bg-[#151210]/70 text-[#FAF8F5] opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <p className="text-xs text-[#26201C]/75 font-sans leading-relaxed">
                    {img.caption}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Associated Verified Client Reviews */}
          {linkedReviews.length > 0 && (
            <div className="pt-6 border-t border-[#DCD3C5] space-y-4">
              <h3 className="text-xs uppercase font-sans tracking-wider text-[#686F58] font-medium">
                Client Reflection on This Project
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {linkedReviews.map((rev) => (
                  <div key={rev.id} className="p-5 bg-white border border-[#DCD3C5] space-y-2 rounded-xs">
                    <div className="flex items-center space-x-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < rev.rating ? 'text-[#B46B4E] fill-[#B46B4E]' : 'text-[#DCD3C5]'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="font-serif italic text-sm sm:text-base text-[#26201C]">
                      &ldquo;{rev.reviewText}&rdquo;
                    </p>
                    <p className="text-xs font-sans text-[#686F58]">
                      &mdash; {rev.clientName} {rev.location ? `(${rev.location})` : ''}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Demonstration Project Note */}
          <div className="p-3.5 bg-white/70 border border-[#DCD3C5] text-center rounded-xs">
            <span className="text-[11px] font-sans tracking-wider uppercase text-[#26201C]/70">
              Demonstration Monograph &bull; Spatial layout and finishes will be tailored to bespoke client commissions.
            </span>
          </div>

          {/* Mobile Bottom CTA */}
          <div className="sm:hidden pt-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onDiscussProject(project.title);
              }}
              className="w-full flex items-center justify-center space-x-2 py-3 bg-[#26201C] text-[#FAF8F5] text-xs tracking-wider uppercase font-sans font-medium rounded-xs"
            >
              <span>Discuss Similar Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Modal Footer with Previous / Next Navigation */}
        <div className="sticky bottom-0 bg-[#FAF8F5] px-6 sm:px-10 py-3.5 border-t border-[#DCD3C5] flex items-center justify-between">
          {prevProject ? (
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="group flex items-center space-x-2 text-xs tracking-wider uppercase font-sans text-[#26201C] hover:text-[#B46B4E] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <div className="text-left hidden sm:block">
                <span className="block text-[9px] text-[#686F58]">Previous</span>
                <span>{prevProject.title}</span>
              </div>
              <span className="sm:hidden">Prev</span>
            </button>
          ) : (
            <div />
          )}

          <div className="text-xs font-mono text-[#686F58]">
            {currentIndex + 1} / {allProjects.length}
          </div>

          {nextProject ? (
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="group flex items-center space-x-2 text-xs tracking-wider uppercase font-sans text-[#26201C] hover:text-[#B46B4E] transition-colors"
            >
              <div className="text-right hidden sm:block">
                <span className="block text-[9px] text-[#686F58]">Next</span>
                <span>{nextProject.title}</span>
              </div>
              <span className="sm:hidden">Next</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          ) : (
            <div />
          )}
        </div>
      </div>

      {/* Full-Screen Photo Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxImage(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label="Close lightbox image"
            className="absolute top-5 right-5 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightboxImage.url}
            alt={lightboxImage.caption}
            className="max-w-full max-h-[82vh] object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          {lightboxImage.caption && (
            <p className="mt-3 text-sm text-[#F3F0E8]/90 font-sans text-center max-w-xl">
              {lightboxImage.caption}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
