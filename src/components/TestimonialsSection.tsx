import React, { useEffect, useState } from 'react';
import { getPublishedTestimonials } from '../services/testimonialsService';
import type { Project, Testimonial } from '../types';
import { ArrowUpRight, Quote, Star } from 'lucide-react';

interface TestimonialsSectionProps {
  projects?: Project[];
  onSelectProject?: (project: Project) => void;
  onInquireReviews?: () => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  projects = [],
  onSelectProject,
  onInquireReviews,
}) => {
  const [reviews, setReviews] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const loadReviews = async () => {
      try {
        const list = await getPublishedTestimonials();
        if (mounted) setReviews(list);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    loadReviews();
    window.addEventListener('kk_testimonials_updated', loadReviews);
    return () => {
      mounted = false;
      window.removeEventListener('kk_testimonials_updated', loadReviews);
    };
  }, []);

  return (
    <section id="reviews" className="py-24 sm:py-32 bg-[#FAF8F5] text-[#26201C] border-t border-[#DCD3C5] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-6 border-b border-[#DCD3C5]">
          <div>
            <div className="flex items-center space-x-2.5 text-xs tracking-[0.2em] uppercase font-sans text-[#686F58] mb-3 font-medium">
              <span className="w-5 h-px bg-[#B46B4E]" />
              <span>Client Reflections &bull; What Our Clients Say</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#26201C] leading-tight">
              In their own words.
            </h2>
          </div>

          <p className="mt-4 md:mt-0 font-sans text-xs sm:text-sm text-[#26201C]/75 max-w-md font-light leading-relaxed">
            Reflections shared by homeowners and clients after living in their completed architectural spaces.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((idx) => (
              <div key={idx} className="h-52 bg-white/70 border border-[#DCD3C5] animate-pulse p-6 rounded-xs" />
            ))}
          </div>
        ) : reviews.length === 0 ? (
          <div className="bg-white/70 border border-[#DCD3C5] p-9 sm:p-12 text-center max-w-2xl mx-auto space-y-4 rounded-xs shadow-xs">
            <Quote className="w-6 h-6 text-[#B46B4E] mx-auto opacity-80" />
            <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#26201C]">
              Verified Client Reflections
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#26201C]/75 font-light leading-relaxed max-w-lg mx-auto">
              We publish authentic reflections submitted by clients upon project handover. Verified testimonials appear here as new commissioned residences complete.
            </p>
            {onInquireReviews && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onInquireReviews}
                  className="inline-flex items-center space-x-1.5 text-xs uppercase tracking-wider font-sans text-[#26201C] hover:text-[#B46B4E] border-b border-[#26201C]/30 hover:border-[#B46B4E] pb-0.5 transition-colors font-medium"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#B46B4E]" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {reviews.map((rev) => {
              const linkedProject = rev.projectId
                ? projects.find((p) => p.id === rev.projectId)
                : undefined;

              return (
                <article
                  key={rev.id}
                  className="bg-white border border-[#DCD3C5] p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-xs rounded-xs hover:border-[#B46B4E] transition-all duration-300"
                >
                  <div className="space-y-3.5">
                    {/* Star rating */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1" aria-label={`${rev.rating} out of 5 stars`}>
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className={`w-3.5 h-3.5 ${
                              starIdx < rev.rating ? 'text-[#B46B4E] fill-[#B46B4E]' : 'text-[#DCD3C5]'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] uppercase tracking-wider font-mono text-[#686F58]">
                        {rev.projectType}
                      </span>
                    </div>

                    <p className="font-serif text-base sm:text-lg text-[#26201C] leading-relaxed font-normal italic">
                      &ldquo;{rev.reviewText}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#DCD3C5] space-y-2.5">
                    <div className="flex items-center space-x-3">
                      {rev.clientPhoto && rev.photoPermissionGranted && (
                        <img
                          src={rev.clientPhoto}
                          alt={rev.clientName}
                          loading="lazy"
                          className="w-9 h-9 rounded-full object-cover border border-[#DCD3C5] shrink-0"
                        />
                      )}
                      <div>
                        <h4 className="font-sans text-xs sm:text-sm font-medium text-[#26201C]">
                          {rev.clientName}
                        </h4>
                        <p className="text-[11px] font-sans text-[#26201C]/60">
                          {[rev.location, rev.reviewDate].filter(Boolean).join(' • ')}
                        </p>
                      </div>
                    </div>

                    {linkedProject && onSelectProject && (
                      <button
                        type="button"
                        onClick={() => onSelectProject(linkedProject)}
                        className="inline-flex items-center space-x-1 text-[11px] uppercase tracking-wider font-sans text-[#686F58] hover:text-[#B46B4E] transition-colors pt-0.5"
                      >
                        <span>View Project: {linkedProject.title}</span>
                        <ArrowUpRight className="w-3 h-3 text-[#B46B4E]" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
