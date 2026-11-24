import React, { useEffect, useState } from 'react';
import { getPublishedVideos } from '../services/videosService';
import type { Project, ProjectVideo } from '../types';
import { Film, Play, X } from 'lucide-react';

interface VideosSectionProps {
  projects?: Project[];
  onSelectProject?: (project: Project) => void;
}

const getEmbedUrl = (rawUrl: string): { type: 'youtube' | 'vimeo' | 'direct'; src: string } => {
  const url = rawUrl.trim();
  const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  if (ytMatch) {
    return {
      type: 'youtube',
      src: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?autoplay=1&mute=1&rel=0`,
    };
  }
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) {
    return {
      type: 'vimeo',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1&muted=1`,
    };
  }
  return { type: 'direct', src: url };
};

export const VideosSection: React.FC<VideosSectionProps> = ({ projects = [], onSelectProject }) => {
  const [videos, setVideos] = useState<ProjectVideo[]>([]);
  const [activeVideo, setActiveVideo] = useState<ProjectVideo | null>(null);

  useEffect(() => {
    let mounted = true;
    const loadVideos = async () => {
      const list = await getPublishedVideos();
      if (mounted) setVideos(list);
    };
    loadVideos();
    window.addEventListener('kk_videos_updated', loadVideos);
    return () => {
      mounted = false;
      window.removeEventListener('kk_videos_updated', loadVideos);
    };
  }, []);

  if (videos.length === 0) {
    return (
      <section id="videos" className="py-20 sm:py-24 bg-[#151210] text-[#FAF8F5] border-t border-[#FAF8F5]/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border border-[#FAF8F5]/10 bg-[#1F1B18] p-8 sm:p-10 rounded-xs">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center space-x-2 text-xs tracking-wider uppercase font-sans text-[#B46B4E]">
                <Film className="w-4 h-4 text-[#B46B4E]" />
                <span>Transformation Films &bull; Walkthroughs</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#FAF8F5]">
                Before &amp; After Spatial Transitions
              </h2>
              <p className="font-sans text-xs sm:text-sm text-[#DCD3C5]/80 font-light">
                Curated walkthrough reels and before-and-after site transitions are managed through our Studio Portal and will appear here as commissioned spaces release.
              </p>
            </div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#B46B4E] border border-[#B46B4E]/30 px-3 py-1.5 shrink-0 self-start md:self-center rounded-2xs">
              Film Archive Ready
            </span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="videos" className="py-24 sm:py-32 bg-[#151210] text-[#FAF8F5] border-t border-[#FAF8F5]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-6 border-b border-[#FAF8F5]/15">
          <div>
            <div className="flex items-center space-x-2.5 text-xs tracking-[0.2em] uppercase font-sans text-[#B46B4E] mb-3 font-medium">
              <span className="w-5 h-px bg-[#B46B4E]" />
              <span>Transformation Films &bull; Studio Reel</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#FAF8F5] leading-tight">
              Spaces in motion.
            </h2>
          </div>

          <p className="mt-4 md:mt-0 font-sans text-xs sm:text-sm text-[#DCD3C5]/80 max-w-md font-light">
            Before-and-after transitions, spatial walkthroughs, and material studies captured in natural daylight.
          </p>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-start">
          {videos.map((vid) => {
            const linkedProject = vid.projectId
              ? projects.find((p) => p.id === vid.projectId)
              : undefined;
            const aspectClass =
              vid.aspectRatio === '9:16'
                ? 'aspect-[9/14]'
                : vid.aspectRatio === '1:1'
                ? 'aspect-square'
                : 'aspect-video';

            return (
              <article key={vid.id} className="bg-[#40352D]/40 border border-[#D8CFC1]/15 overflow-hidden group">
                <button
                  type="button"
                  onClick={() => setActiveVideo(vid)}
                  className={`relative w-full ${aspectClass} overflow-hidden bg-black/40 block text-left focus:outline-none`}
                  aria-label={`Play video: ${vid.title}`}
                >
                  {vid.thumbnailUrl ? (
                    <img
                      src={vid.thumbnailUrl}
                      alt={vid.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#302E2A] text-[#D8CFC1]/60">
                      <Film className="w-8 h-8 mb-2 text-[#777B65]" />
                      <span className="text-xs font-mono uppercase tracking-wider">{vid.aspectRatio} Reel</span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-[#F3F0E8] text-[#40352D] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                      <Play className="w-4 h-4 fill-[#40352D] ml-0.5" />
                    </span>
                  </div>

                  <span className="absolute top-2.5 left-2.5 text-[10px] font-mono uppercase tracking-wider bg-[#302E2A]/80 text-[#F3F0E8] px-2 py-0.5">
                    {vid.category}
                  </span>
                  {vid.durationLabel && (
                    <span className="absolute bottom-2.5 right-2.5 text-[10px] font-mono bg-[#302E2A]/80 text-[#F3F0E8] px-2 py-0.5">
                      {vid.durationLabel}
                    </span>
                  )}
                </button>

                <div className="p-5 space-y-1.5">
                  <h3 className="font-serif text-lg sm:text-xl text-[#F3F0E8] font-normal">{vid.title}</h3>
                  {vid.caption && (
                    <p className="text-xs font-sans text-[#D8CFC1]/80 leading-relaxed">{vid.caption}</p>
                  )}
                  {linkedProject && onSelectProject && (
                    <button
                      type="button"
                      onClick={() => onSelectProject(linkedProject)}
                      className="text-[11px] uppercase tracking-wider text-[#777B65] hover:text-[#D8CFC1] pt-1 inline-block"
                    >
                      Explore {linkedProject.title} &rarr;
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Video Lightbox Player */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#302E2A] border border-[#D8CFC1]/20 p-4 sm:p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#777B65] font-mono block">
                  {activeVideo.category}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-[#F3F0E8]">{activeVideo.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="p-1.5 text-[#F3F0E8]/70 hover:text-[#F3F0E8] bg-[#F3F0E8]/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {(() => {
              const parsed = getEmbedUrl(activeVideo.videoUrl);
              const containerAspect =
                activeVideo.aspectRatio === '9:16'
                  ? 'max-w-sm mx-auto aspect-[9/16]'
                  : activeVideo.aspectRatio === '1:1'
                  ? 'max-w-xl mx-auto aspect-square'
                  : 'w-full aspect-video';

              if (parsed.type === 'direct') {
                return (
                  <div className={containerAspect}>
                    <video
                      src={parsed.src}
                      controls
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full bg-black object-contain"
                    />
                  </div>
                );
              }

              return (
                <div className={containerAspect}>
                  <iframe
                    src={parsed.src}
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0 bg-black"
                  />
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </section>
  );
};
