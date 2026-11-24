import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { StudioStory } from '../components/StudioStory';
import { ServicesSection } from '../components/ServicesSection';
import { FeaturedProjects } from '../components/FeaturedProjects';
import { MaterialsSection } from '../components/MaterialsSection';
import { VideosSection } from '../components/VideosSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { PackagesSection } from '../components/PackagesSection';
import { ProcessSection } from '../components/ProcessSection';
import { ContactSection } from '../components/ContactSection';
import type { Project, SiteSettings } from '../types';
import { ArrowUpRight, Sparkles } from 'lucide-react';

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
  initialProjectType,
}) => {
  return (
    <div className="relative">
      {/* Editorial Hero Section (Synthesizing Decora & Studio Arc) */}
      <HeroSection
        onExploreWork={onExploreWork}
        onDiscussSpace={() => onOpenEnquiry()}
        entrancePhase={entrancePhase}
      />

      {/* Brand Story / About Studio with Arched Wall Niche & 4 Pillars */}
      <StudioStory settings={siteSettings} />

      {/* Architectural Disciplines (Section 02 - Dark Monograph) */}
      <ServicesSection
        onSelectService={(serviceTitle) => onOpenEnquiry(serviceTitle)}
      />

      {/* Featured Projects / Curated Portfolio & Dossiers */}
      <FeaturedProjects
        onOpenProject={onOpenProject}
      />

      {/* Special Atelier Consultation Banner (Decora-inspired warm curved vignette) */}
      <section className="py-12 sm:py-16 bg-[#FAF8F5] px-6 sm:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#26201C] via-[#332A24] to-[#453931] text-[#FAF8F5] p-8 sm:p-12 lg:p-14 shadow-[0_20px_50px_rgba(38,32,28,0.18)] border border-[#FAF8F5]/10">
            {/* Background architectural light wash */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#B46B4E]/15 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center space-x-2 text-[10px] sm:text-xs uppercase tracking-[0.22em] font-sans text-[#BAA27E] font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-[#B46B4E]" />
                  <span>Private Atelier Consultation</span>
                </div>
                
                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-white leading-tight">
                  Reserve an Architectural Discovery Session for Your Residence
                </h3>
                
                <p className="text-xs sm:text-sm text-[#DCD3C5]/85 font-sans font-light leading-relaxed max-w-2xl">
                  Meet directly with our principal design team. We review floorplans, spatial circulation, natural lighting orientation, and tactile material palettes tailored to your lifestyle.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end items-start lg:items-end">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry('Private Atelier Consultation')}
                  className="w-full sm:w-auto px-7 py-3.5 bg-[#B46B4E] hover:bg-[#FAF8F5] text-white hover:text-[#26201C] text-xs uppercase tracking-widest font-sans font-medium transition-all duration-300 rounded-xs shadow-sm flex items-center justify-center space-x-2 group"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/portfolio')}
                  className="w-full sm:w-auto px-6 py-3 border border-[#FAF8F5]/30 hover:border-white text-[#FAF8F5] text-xs uppercase tracking-wider font-sans font-medium transition-colors text-center"
                >
                  View Full Archives
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tactile Material Library Board (What We Use) */}
      <MaterialsSection />

      {/* Transformation Videos & Site Walkthroughs */}
      <VideosSection
        projects={liveProjects}
        onSelectProject={onOpenProject}
      />

      {/* Client Reviews & Testimonials */}
      <TestimonialsSection
        projects={liveProjects}
        onSelectProject={onOpenProject}
        onInquireReviews={() => onOpenEnquiry()}
      />

      {/* Packages Comparison: Silver / Gold / Platinum */}
      <PackagesSection
        onSelectPackage={(pkgName) => onOpenEnquiry(pkgName)}
      />

      {/* Design Process Section */}
      <ProcessSection />

      {/* Contact & Enquiry Experience */}
      <ContactSection
        initialProjectType={initialProjectType || 'Residential Interiors'}
        settings={siteSettings}
      />
    </div>
  );
};
