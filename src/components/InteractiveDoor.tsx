import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, ArrowUpRight } from 'lucide-react';
import { playArchitecturalEntranceChime } from '../utils/audio';

interface InteractiveDoorProps {
  onStartOpening: () => void;
  onEnterComplete: () => void;
}

export const InteractiveDoor: React.FC<InteractiveDoorProps> = ({
  onStartOpening,
  onEnterComplete,
}) => {
  const [doorState, setDoorState] = useState<'closed' | 'opening' | 'dolly' | 'completed'>('closed');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<number[]>([]);

  const clearDoorTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearDoorTimers();
  }, []);

  useEffect(() => {
    // Check reduced motion accessibility preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleMotionChange);
    return () => mediaQuery.removeEventListener('change', handleMotionChange);
  }, []);

  // Prevent background scrolling while entrance door is active
  useEffect(() => {
    if (doorState !== 'completed') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [doorState]);

  const triggerOpenDoors = () => {
    if (doorState !== 'closed') return;

    if (soundEnabled && !prefersReducedMotion) {
      playArchitecturalEntranceChime();
    }

    if (prefersReducedMotion) {
      setDoorState('completed');
      try {
        sessionStorage.setItem('kk_door_opened', 'true');
      } catch {
        // ignore
      }
      onEnterComplete();
      return;
    }

    // Step 1: Both grand wooden doors begin opening outward around their outer hinges
    setDoorState('opening');
    onStartOpening();

    // Step 2: At 550ms, as the heavy doors swing wide, camera begins smooth forward dolly into the room
    const dollyTimer = window.setTimeout(() => {
      setDoorState('dolly');
    }, 550);

    // Step 3: At 1850ms, the entrance sequence completes smoothly into the live homepage
    const completeTimer = window.setTimeout(() => {
      setDoorState('completed');
      try {
        sessionStorage.setItem('kk_door_opened', 'true');
      } catch {
        // ignore
      }
      onEnterComplete();
    }, 1850);

    timersRef.current = [dollyTimer, completeTimer];
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerOpenDoors();
    }
  };

  const handleSkip = () => {
    clearDoorTimers();
    setDoorState('completed');
    try {
      sessionStorage.setItem('kk_door_opened', 'true');
    } catch {
      // ignore
    }
    onEnterComplete();
  };

  if (doorState === 'completed') {
    return null;
  }

  const isOpeningOrBeyond = doorState === 'opening' || doorState === 'dolly';
  const isDollying = doorState === 'dolly';

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 w-screen h-screen h-[100svh] z-50 overflow-hidden select-none bg-[#100D0B] flex flex-col justify-between items-center transition-all ${
        isDollying ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        transform: isDollying ? 'scale(1.14)' : 'scale(1)',
        transitionProperty: 'transform, opacity',
        transitionDuration: isDollying ? '1100ms' : '0ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      aria-label="Grand architectural double-leaf entrance to KK Interiors & Designs"
      role="dialog"
      aria-modal="true"
    >
      {/* Background Architectural Atmosphere: Dark Bronze Plaster & Ambient Lighting */}
      <div className="absolute inset-0 bg-[#161210] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(166,139,98,0.18)_0%,_rgba(20,16,14,0.85)_65%,_#0E0B09_100%)] pointer-events-none" />

      {/* Top Architectural Transom Light Beam */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-48 bg-gradient-to-b from-amber-100/10 via-amber-200/5 to-transparent blur-2xl pointer-events-none" />

      {/* Top Architectural Header & Compact Branding Overlay */}
      <header className="relative w-full px-4 sm:px-8 pt-3 sm:pt-4 pb-1 sm:pb-2 flex justify-between items-center z-30 pointer-events-auto">
        {/* Left: Entrance Indicator */}
        <div className="flex items-center space-x-2 text-cream/70 text-xs tracking-widest font-sans uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-brass animate-pulse" />
          <span className="font-medium text-[10px] sm:text-xs tracking-ultra hidden sm:inline">Grand Villa Entrance</span>
          <span className="font-medium text-[10px] tracking-ultra sm:hidden">Entrance</span>
        </div>

        {/* Center: Refined Editorial Branding */}
        <div className="flex flex-col items-center justify-center text-center px-2">
          <div className="flex items-center space-x-2 sm:space-x-2.5">
            <span className="font-serif text-xl sm:text-2xl md:text-3xl tracking-widest font-light text-[#FAF8F5] leading-none">
              KK
            </span>
            <span className="text-brass/70 font-serif text-xs">•</span>
            <span className="font-sans text-[10px] sm:text-xs tracking-[0.32em] uppercase text-[#EAE2D5] font-normal">
              Interiors &amp; Designs
            </span>
          </div>
          <p className="hidden md:block mt-0.5 font-serif italic text-[11px] text-taupe/90 tracking-wide">
            &ldquo;An entrance to extraordinary living.&rdquo;
          </p>
        </div>

        {/* Right: Sound & Skip Intro */}
        <div className="flex items-center space-x-4 sm:space-x-6">
          <button
            type="button"
            onClick={() => setSoundEnabled(!soundEnabled)}
            aria-label={soundEnabled ? 'Mute ambient chime' : 'Enable ambient chime'}
            className="flex items-center space-x-1.5 text-xs tracking-widest text-cream/80 hover:text-white transition-colors font-sans uppercase p-1 focus:outline-none focus:ring-1 focus:ring-brass"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-brass" />
                <span className="hidden sm:inline">Sound</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-taupe" />
                <span className="hidden sm:inline">Muted</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleSkip}
            className="text-xs tracking-ultra text-cream/80 hover:text-white transition-colors font-sans uppercase border-b border-brass/40 hover:border-brass pb-0.5 focus:outline-none focus:ring-1 focus:ring-brass"
          >
            Skip Intro
          </button>
        </div>
      </header>

      {/* 
        MAIN COMPOSITION: MASSIVE FULL-SCREEN GRAND ARCHITECTURAL DOUBLE DOOR
        Fills 85% to 92% of visible viewport width and height in monumental symmetrical composition
      */}
      <main className="relative flex-1 w-full flex flex-col items-center justify-center px-2 sm:px-4 md:px-6 py-1 z-10 overflow-hidden">
        {/* 
          GRAND ARCHITECTURAL DOUBLE-LEAF PORTAL ASSEMBLY
          Occupies 85-92% of the viewport width and 84-88% of viewport height
        */}
        <div
          className="relative flex items-center justify-center cursor-pointer group focus:outline-none pointer-events-auto"
          tabIndex={0}
          role="button"
          aria-label="Click or press Enter to open the grand double entrance doors and step inside"
          onClick={triggerOpenDoors}
          onKeyDown={handleKeyDown}
          style={{
            width: 'min(94vw, calc(88svh * 1.45))',
            height: 'min(86svh, calc(94vw / 0.75))',
          }}
        >
          {/* Outer Stepped Architrave Frame (Dark Bronze & Honed Basalt Stone) */}
          <div className="relative w-full h-full p-2 sm:p-3 md:p-3.5 bg-gradient-to-b from-[#2B231D] via-[#1E1814] to-[#140F0D] border-2 border-[#4A3D33] shadow-[0_30px_90px_rgba(0,0,0,0.9),inset_0_1px_2px_rgba(255,255,255,0.12)] rounded-xs flex flex-col">
            {/* Top Architectural Cove Illumination Strip */}
            <div className="absolute top-0 left-6 right-6 h-1 bg-gradient-to-r from-transparent via-amber-300/70 to-transparent blur-xs pointer-events-none" />

            {/* Inner Bronze Inset Reveal */}
            <div className="relative flex-1 w-full border border-[#3C3026] p-0.5 sm:p-1 bg-[#17120F] overflow-hidden flex items-stretch">
              {/* Left Flanking Architectural Walnut Panel (Framing on wider screens) */}
              <div className="hidden md:block relative w-[21.9%] h-full overflow-hidden border-r border-[#1B140F] bg-[#2E2218] select-none pointer-events-none shrink-0">
                <img
                  src="/assets/grand_flank_left.webp"
                  alt="Left architectural carved walnut panel"
                  className="w-full h-full object-fill object-center filter brightness-[0.97] contrast-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-amber-100/5 to-amber-200/10 pointer-events-none" />
                <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-amber-300/15 to-transparent pointer-events-none" />
              </div>

              {/* 
                THE 3D DOUBLE-DOOR PORTAL VIEWPORT
                Behind both door leaves is the live homepage hero living room with golden light spill
              */}
              <div
                className="relative flex-1 md:w-[56.2%] h-full overflow-visible"
                style={{
                  perspective: '2000px',
                  perspectiveOrigin: '50% 50%',
                }}
              >
                {/* 
                  INTERIOR SANCTUARY REVEALED BEHIND THE DOORS:
                  High-res contemporary architectural living room with warm oak and soft daylight
                */}
                <div className="absolute inset-0 overflow-hidden bg-[#241D17]">
                  {/* High-res interior photograph */}
                  <img
                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1920&q=90"
                    alt="Illuminated contemporary interior space revealed behind double doors"
                    className="w-full h-full object-cover object-center filter brightness-[0.88] contrast-[1.05]"
                  />

                  {/* Warm Golden Interior Light Spill (blooms when doors part) */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r from-amber-300/35 via-amber-100/20 to-amber-300/35 pointer-events-none transition-opacity duration-1000 ease-out ${
                      isOpeningOrBeyond ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  {/* Center Radial Light Burst as Doors Open */}
                  <div
                    className={`absolute inset-0 bg-radial from-amber-100/30 via-transparent to-transparent pointer-events-none transition-all duration-1000 ${
                      isOpeningOrBeyond ? 'scale-150 opacity-100' : 'scale-75 opacity-0'
                    }`}
                  />
                </div>

                {/* 
                  =======================================================
                  LEFT DOOR PANEL (Rotates outward to the left)
                  =======================================================
                */}
                <div
                  className="absolute top-0 bottom-0 left-0 w-1/2 overflow-visible origin-left transition-transform group-hover:brightness-[1.03]"
                  style={{
                    transformOrigin: '0% 50% 0px',
                    transformStyle: 'preserve-3d',
                    transform: isOpeningOrBeyond
                      ? 'rotateY(-84deg) translateZ(-8px)'
                      : 'rotateY(0deg) translateZ(0px)',
                    transitionDuration: isOpeningOrBeyond ? '1650ms' : '400ms',
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  {/* Left Door Front Face: Rich Smoked Walnut & Handcrafted Geometric Relief */}
                  <div
                    className="absolute inset-0 overflow-hidden border-r border-[#1B140F] bg-[#2E2218]"
                    style={{
                      backfaceVisibility: 'hidden',
                      boxShadow: isOpeningOrBeyond
                        ? '-20px 24px 50px rgba(0,0,0,0.65)'
                        : '-2px 2px 12px rgba(0,0,0,0.3)',
                    }}
                  >
                    {/* High-res Left Door Panel Texture */}
                    <img
                      src="/assets/grand_door_left.webp"
                      alt="Left hand-crafted walnut door panel"
                      className="w-full h-full object-fill object-center filter brightness-[0.98] contrast-[1.02]"
                    />

                    {/* Subtle Grazing Light Overlay from Top-Left */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none" />

                    {/* Outer Vertical Left Hinge Brackets */}
                    <div className="absolute top-12 left-0 w-2 h-7 bg-[#A68B62] border-r border-[#6B5532] shadow-xs" />
                    <div className="absolute bottom-16 left-0 w-2 h-7 bg-[#A68B62] border-r border-[#6B5532] shadow-xs" />
                  </div>

                  {/* 
                    LEFT DOOR 3D THICKNESS (Right Edge / Meeting Stile):
                    Solid 22px timber thickness that swings into view as the door rotates
                  */}
                  <div
                    className="absolute top-0 right-0 bottom-0 w-[22px] bg-[#1E150F] border-l border-black/50 flex flex-col items-center justify-center"
                    style={{
                      transform: 'rotateY(90deg) translateZ(11px)',
                      transformOrigin: 'right center',
                      backfaceVisibility: 'visible',
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-[#160E0A] via-[#241710] to-[#160E0A]" />
                    {/* Antique Brass Mortise Latch Bolt */}
                    <div className="relative z-10 w-2.5 h-10 bg-[#A68B62] border border-[#6B5532] rounded-xs flex items-center justify-center shadow-inner">
                      <div className="w-1.5 h-4 bg-[#423420] rounded-xs" />
                    </div>
                  </div>

                  {/* Left Door Back Face (Interior Room Side) */}
                  <div
                    className="absolute inset-0 bg-[#281D14] border-l border-[#3E2D20]"
                    style={{
                      transform: 'rotateY(180deg) translateZ(22px)',
                      backfaceVisibility: 'hidden',
                    }}
                  >
                    <div className="absolute inset-4 border border-[#3E2D20]/60 opacity-60" />
                  </div>
                </div>

                {/* 
                  =======================================================
                  RIGHT DOOR PANEL (Rotates outward to the right)
                  =======================================================
                */}
                <div
                  className="absolute top-0 bottom-0 right-0 w-1/2 overflow-visible origin-right transition-transform group-hover:brightness-[1.03]"
                  style={{
                    transformOrigin: '100% 50% 0px',
                    transformStyle: 'preserve-3d',
                    transform: isOpeningOrBeyond
                      ? 'rotateY(84deg) translateZ(-8px)'
                      : 'rotateY(0deg) translateZ(0px)',
                    transitionDuration: isOpeningOrBeyond ? '1650ms' : '400ms',
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  {/* Right Door Front Face: Rich Smoked Walnut & Handcrafted Geometric Relief */}
                  <div
                    className="absolute inset-0 overflow-hidden border-l border-[#1B140F] bg-[#2E2218]"
                    style={{
                      backfaceVisibility: 'hidden',
                      boxShadow: isOpeningOrBeyond
                        ? '20px 24px 50px rgba(0,0,0,0.65)'
                        : '2px 2px 12px rgba(0,0,0,0.3)',
                    }}
                  >
                    {/* High-res Right Door Panel Texture */}
                    <img
                      src="/assets/grand_door_right.webp"
                      alt="Right hand-crafted walnut door panel"
                      className="w-full h-full object-fill object-center filter brightness-[0.98] contrast-[1.02]"
                    />

                    {/* Subtle Grazing Light Overlay from Top-Right */}
                    <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-white/5 to-white/10 pointer-events-none" />

                    {/* Outer Vertical Right Hinge Brackets */}
                    <div className="absolute top-12 right-0 w-2 h-7 bg-[#A68B62] border-l border-[#6B5532] shadow-xs" />
                    <div className="absolute bottom-16 right-0 w-2 h-7 bg-[#A68B62] border-l border-[#6B5532] shadow-xs" />
                  </div>

                  {/* 
                    RIGHT DOOR 3D THICKNESS (Left Edge / Meeting Stile):
                    Solid 22px timber thickness that swings into view as the door rotates
                  */}
                  <div
                    className="absolute top-0 left-0 bottom-0 w-[22px] bg-[#1E150F] border-r border-black/50 flex flex-col items-center justify-center"
                    style={{
                      transform: 'rotateY(-90deg) translateZ(11px)',
                      transformOrigin: 'left center',
                      backfaceVisibility: 'visible',
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-[#160E0A] via-[#241710] to-[#160E0A]" />
                    {/* Antique Brass Strike Plate */}
                    <div className="relative z-10 w-2.5 h-10 bg-[#A68B62] border border-[#6B5532] rounded-xs flex items-center justify-center shadow-inner">
                      <div className="w-1.5 h-4 bg-[#423420] rounded-xs" />
                    </div>
                  </div>

                  {/* Right Door Back Face (Interior Room Side) */}
                  <div
                    className="absolute inset-0 bg-[#281D14] border-r border-[#3E2D20]"
                    style={{
                      transform: 'rotateY(180deg) translateZ(22px)',
                      backfaceVisibility: 'hidden',
                    }}
                  >
                    <div className="absolute inset-4 border border-[#3E2D20]/60 opacity-60" />
                  </div>
                </div>

                {/* 
                  VISIBLE CENTRAL SEAM (When doors are closed)
                  Fine 2px vertical astragal shadow groove down the exact center
                */}
                <div
                  className={`absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-0.5 bg-[#120D09] shadow-sm pointer-events-none transition-opacity duration-300 z-20 ${
                    isOpeningOrBeyond ? 'opacity-0' : 'opacity-100'
                  }`}
                />
              </div>

              {/* Right Flanking Architectural Walnut Panel (Framing on wider screens) */}
              <div className="hidden md:block relative w-[21.9%] h-full overflow-hidden border-l border-[#1B140F] bg-[#2E2218] select-none pointer-events-none shrink-0">
                <img
                  src="/assets/grand_flank_right.webp"
                  alt="Right architectural carved walnut panel"
                  className="w-full h-full object-fill object-center filter brightness-[0.97] contrast-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-amber-100/5 to-amber-200/10 pointer-events-none" />
                <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-amber-300/15 to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Bottom Monolithic Honed Stone Threshold Step */}
            <div className="relative h-4 sm:h-5 bg-gradient-to-t from-[#140F0D] to-[#2A221C] border-t border-[#4A3C31] shadow-md flex items-center justify-center">
              <div className="w-32 sm:w-48 h-0.5 bg-[#A68B62]/50 rounded-full" />
            </div>
          </div>

          {/* 
            DISCREET INTERACTION PROMPT FLOATING OVER LOWER THRESHOLD:
            "OPEN THE DOORS ↗"
          */}
          <div
            className={`absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-30 pointer-events-auto transition-all duration-500 ${
              isOpeningOrBeyond ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'
            }`}
          >
            <button
              type="button"
              onClick={triggerOpenDoors}
              className="group inline-flex items-center space-x-2.5 px-6 sm:px-8 py-2.5 sm:py-3 bg-[#17120F]/90 hover:bg-[#231B15] backdrop-blur-md border border-brass/60 hover:border-brass text-cream hover:text-white text-[11px] sm:text-xs tracking-ultra font-sans uppercase transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.8)] hover:shadow-[0_0_25px_rgba(166,139,98,0.4)] focus:outline-none focus:ring-1 focus:ring-brass rounded-xs"
            >
              <span className="font-medium">Open the Doors</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brass group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </main>

      {/* Subtle Footer Coordinates */}
      <footer className="relative w-full px-4 py-1.5 text-center z-10 pointer-events-none">
        <span className="text-[9px] tracking-[0.28em] uppercase font-mono text-taupe/50">
          Monumental Villa Entrance • Click doors or prompt to enter
        </span>
      </footer>
    </div>
  );
};
