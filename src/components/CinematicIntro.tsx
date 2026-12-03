import { useCallback, useEffect, useRef, useState, type FC } from 'react';
import { ArrowDownRight, Volume2, VolumeX } from 'lucide-react';

const COPY_REVEAL_TIME = 7.2;
const EXIT_TRANSITION_MS = 1000;
const SCROLL_SECONDS_PER_PIXEL = 0.003;

interface CinematicIntroProps {
  onStartOpening: () => void;
  onEnterComplete: () => void;
}

export const CinematicIntro: FC<CinematicIntroProps> = ({
  onStartOpening,
  onEnterComplete,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const isEndingRef = useRef(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCopyVisible, setIsCopyVisible] = useState(false);
  const [isEnding, setIsEnding] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handlePreferenceChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };

    preference.addEventListener('change', handlePreferenceChange);
    return () => preference.removeEventListener('change', handlePreferenceChange);
  }, []);

  const enterStudio = useCallback(() => {
    try {
      sessionStorage.setItem('kk_door_opened', 'true');
    } catch {
      // Session storage can be unavailable in private browsing contexts.
    }
    onEnterComplete();
  }, [onEnterComplete]);

  const handleVideoEnded = useCallback(() => {
    if (isEndingRef.current) return;
    isEndingRef.current = true;

    if (reducedMotion) {
      enterStudio();
      return;
    }

    setIsEnding(true);
    window.setTimeout(enterStudio, EXIT_TRANSITION_MS);
  }, [enterStudio, reducedMotion]);

  useEffect(() => {
    const intro = introRef.current;
    const video = videoRef.current;
    if (!intro || !video || isEnding) return;

    const seekVideo = (deltaPixels: number) => {
      const duration = video.duration;
      if (isEndingRef.current || !Number.isFinite(duration) || duration <= 0) return;

      const nextTime = Math.max(
        0,
        Math.min(duration, video.currentTime + deltaPixels * SCROLL_SECONDS_PER_PIXEL)
      );
      if (nextTime === video.currentTime) return;

      video.currentTime = nextTime;
      if (nextTime >= COPY_REVEAL_TIME) setIsCopyVisible(true);
      if (nextTime >= duration) handleVideoEnded();
    };

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;

      const unitScale =
        event.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? 16
          : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
            ? window.innerHeight
            : 1;
      event.preventDefault();
      seekVideo(event.deltaY * unitScale);
    };

    let lastTouchY: number | null = null;
    const handleTouchStart = (event: TouchEvent) => {
      lastTouchY = event.touches[0]?.clientY ?? null;
    };
    const handleTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch || lastTouchY === null) return;

      const deltaY = lastTouchY - touch.clientY;
      lastTouchY = touch.clientY;
      if (deltaY !== 0) event.preventDefault();
      seekVideo(deltaY);
    };
    const handleTouchEnd = () => {
      lastTouchY = null;
    };

    intro.addEventListener('wheel', handleWheel, { passive: false });
    intro.addEventListener('touchstart', handleTouchStart, { passive: true });
    intro.addEventListener('touchmove', handleTouchMove, { passive: false });
    intro.addEventListener('touchend', handleTouchEnd, { passive: true });
    intro.addEventListener('touchcancel', handleTouchEnd, { passive: true });

    return () => {
      intro.removeEventListener('wheel', handleWheel);
      intro.removeEventListener('touchstart', handleTouchStart);
      intro.removeEventListener('touchmove', handleTouchMove);
      intro.removeEventListener('touchend', handleTouchEnd);
      intro.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [handleVideoEnded, isEnding]);

  const playVideo = async () => {
    try {
      await videoRef.current?.play();
      setVideoError(false);
    } catch {
      setVideoError(true);
    }
  };

  const toggleSound = () => {
    setIsMuted((muted) => !muted);
  };

  return (
    <div
      ref={introRef}
      className={`cinematic-intro fixed inset-0 z-[70] overflow-hidden bg-[#17130F] text-[#F5F1E9] transition-opacity duration-1000 ease-in-out ${
        isEnding ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src="/assets/kk-opening.mp4?v=2"
        poster="/assets/kk-opening-end.jpg?v=2"
        autoPlay={!reducedMotion}
        muted={isMuted}
        playsInline
        preload="auto"
        aria-label="A cinematic view of the studio's carved walnut entrance opening"
        onPlay={() => {
          setIsPlaying(true);
          onStartOpening();
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={handleVideoEnded}
        onError={() => setVideoError(true)}
        onTimeUpdate={(event) => {
          if (event.currentTarget.currentTime >= COPY_REVEAL_TIME) {
            setIsCopyVisible(true);
          }
        }}
      />

      <div className="cinematic-intro__shade absolute inset-0" />

      <div className="relative z-10 flex min-h-full flex-col justify-between px-6 py-7 sm:px-12 sm:py-9 lg:px-20 xl:px-24 lg:py-12">
        <header className="flex items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <img
              src="/assets/kk-logo.png"
              alt=""
              className="h-10 w-10 object-contain brightness-0 invert"
            />
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] sm:text-sm">
                KK INTERIOR DESIGN STUDIO
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-white/65">
                Nashik · Mumbai · Thane
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={enterStudio}
            className="rounded-full border border-white/40 px-4 py-2 text-[10px] uppercase tracking-[0.18em] transition-colors hover:bg-white hover:text-[#29231F] sm:px-5 sm:text-xs"
          >
            Skip introduction
          </button>
        </header>

        <main
          aria-hidden={!isCopyVisible && !videoError}
          className={`my-auto w-full max-w-5xl py-14 transition-all duration-700 ${
            isCopyVisible || videoError
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-4 opacity-0'
          }`}
        >
          <div className="max-w-4xl lg:relative lg:-top-12">
            <p className="mb-5 inline-flex items-center gap-2.5 text-xs font-sans font-semibold uppercase tracking-[0.22em] text-[#E8D0A7]">
              <span className="h-px w-8 bg-[#E8D0A7]" />
              Residential &amp; commercial interiors
            </p>
            <h1 className="max-w-4xl font-serif text-5xl font-light leading-[0.98] tracking-tight sm:text-6xl lg:text-8xl">
              Spaces made
              <br />
              <span className="italic text-[#E8D0A7]">to feel like home.</span>
            </h1>
          </div>
        </main>

        <footer className="flex flex-col gap-5 border-t border-white/25 pt-5 sm:flex-row sm:items-end sm:justify-between">
          <p
            aria-hidden={!isCopyVisible && !videoError}
            className={`max-w-sm text-xs leading-relaxed text-white/75 transition-opacity duration-700 sm:text-sm ${
              isCopyVisible || videoError ? 'opacity-100' : 'opacity-0'
            }`}
          >
            A short film from the KK Interior Design Studio. Sound is off until you choose to turn it on.
          </p>
          <div className="flex items-center gap-3">
            {(reducedMotion || videoError) && (
              <button
                type="button"
                onClick={playVideo}
                className="flex items-center gap-2 rounded-full bg-[#F5F1E9] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#29231F] transition-colors hover:bg-white sm:text-xs"
              >
                {videoError ? 'Try film again' : 'Play film'}
                <ArrowDownRight className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={toggleSound}
              aria-label={isMuted ? 'Turn film sound on' : 'Turn film sound off'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 transition-colors hover:bg-white/15"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <span className="min-w-[7rem] text-right font-mono text-[10px] uppercase tracking-[0.12em] text-white/65">
              {isPlaying ? 'Scroll to advance' : videoError ? 'Film unavailable' : '10 sec film'}
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
};
