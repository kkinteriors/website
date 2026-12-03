import { useState, useEffect } from 'react';
import { CinematicIntro } from './components/CinematicIntro';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { ScrollRevealRoot } from './components/ScrollRevealRoot';
import { LegalPage } from './components/LegalPage';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ProjectDetailsModal } from './components/ProjectDetailsModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ContactPage } from './pages/ContactPage';
import { portfolioProjects } from './data/portfolioData';
import { AdminLayout } from './admin/AdminLayout';
import { AdminLogin } from './admin/AdminLogin';
import { getStoredAdminUser, verifyAdminSession } from './services/authService';
import { getPublishedProjects } from './services/projectsService';
import { defaultSiteSettings, getSiteSettings } from './services/settingsService';
import { isSupabaseConfigured } from './lib/supabase';
import type { Project, AdminUser, SiteSettings } from './types';

type EntrancePhase = 'idle' | 'opening' | 'entered';

export function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(() => getStoredAdminUser());
  const [liveProjects, setLiveProjects] = useState<Project[]>(() =>
    isSupabaseConfigured() ? [] : portfolioProjects
  );
  const [projectsLoaded, setProjectsLoaded] = useState<boolean>(() => !isSupabaseConfigured());
  const [projectsError, setProjectsError] = useState<string | null>(null);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(defaultSiteSettings);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Load live published projects & website settings
  useEffect(() => {
    let active = true;
    const loadPublicData = async () => {
      try {
        const [projsRes, settingsRes] = await Promise.allSettled([
          getPublishedProjects(),
          getSiteSettings(),
        ]);
        if (!active) return;

        if (projsRes.status === 'fulfilled') {
          setLiveProjects(projsRes.value);
          setProjectsError(null);
        } else {
          setLiveProjects([]);
          setProjectsError(
            projsRes.reason instanceof Error
              ? projsRes.reason.message
              : 'Unable to load published portfolio projects.'
          );
        }

        if (settingsRes.status === 'fulfilled') {
          setSiteSettings(settingsRes.value);
        }
      } finally {
        if (active) setProjectsLoaded(true);
      }
    };

    loadPublicData();

    const handleProjectsUpdated = () => {
      getPublishedProjects()
        .then((projs) => {
          if (!active) return;
          setLiveProjects(projs);
          setProjectsError(null);
          setProjectsLoaded(true);
        })
        .catch((err: any) => {
          if (!active) return;
          setProjectsError(err?.message || 'Unable to load published portfolio projects.');
          setProjectsLoaded(true);
        });
    };
    const handleSettingsUpdated = () => {
      getSiteSettings().then((s) => {
        if (active) setSiteSettings(s);
      });
    };

    window.addEventListener('kk_projects_updated', handleProjectsUpdated);
    window.addEventListener('kk_settings_updated', handleSettingsUpdated);
    return () => {
      active = false;
      window.removeEventListener('kk_projects_updated', handleProjectsUpdated);
      window.removeEventListener('kk_settings_updated', handleSettingsUpdated);
    };
  }, []);

  const [entrancePhase, setEntrancePhase] = useState<EntrancePhase>(() => {
    const p = window.location.pathname;
    if (
      p.startsWith('/projects/') ||
      p === '/privacy-policy' ||
      p === '/terms-and-conditions' ||
      p === '/about' ||
      p === '/services' ||
      p === '/portfolio' ||
      p === '/contact' ||
      p.startsWith('/admin')
    ) {
      return 'entered';
    }
    try {
      return sessionStorage.getItem('kk_door_opened') === 'true' ? 'entered' : 'idle';
    } catch {
      return 'idle';
    }
  });

  const [enquiryProjectType, setEnquiryProjectType] = useState<string>('Turnkey Project Execution');

  const routeProjectSlug = currentPath.startsWith('/projects/')
    ? currentPath.replace('/projects/', '').replace(/\/+$/, '')
    : null;
  const activeProject = routeProjectSlug
    ? liveProjects.find((p) => p.slug === routeProjectSlug) || null
    : null;

  // Synchronize document title, canonical URL, OG URL, & robots directive per route
  useEffect(() => {
    const robotsMeta = document.querySelector('meta[name="robots"]');
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    const ogUrlMeta = document.querySelector('meta[property="og:url"]');
    const descMeta = document.querySelector('meta[name="description"]');
    const baseDomain = (siteSettings.websiteUrl || 'https://kkinterior.co').replace(/\/+$/, '');
    const normalizedPath = currentPath === '/' ? '/' : currentPath;

    canonicalLink?.setAttribute('href', `${baseDomain}${normalizedPath}`);
    ogUrlMeta?.setAttribute('content', `${baseDomain}${normalizedPath}`);

    if (currentPath.startsWith('/admin')) {
      document.title = 'Studio Administration | KK Interiors & Designs';
      robotsMeta?.setAttribute('content', 'noindex, nofollow');
    } else if (currentPath === '/privacy-policy') {
      document.title = 'Privacy Policy | KK Interiors & Designs';
      robotsMeta?.setAttribute('content', 'index, follow');
    } else if (currentPath === '/terms-and-conditions') {
      document.title = 'Terms & Conditions | KK Interiors & Designs';
      robotsMeta?.setAttribute('content', 'index, follow');
    } else if (currentPath === '/about') {
      document.title = 'About Studio | KK Interiors & Designs';
      descMeta?.setAttribute(
        'content',
        'KK Interiors & Designs is an interior architecture practice dedicated to quiet luxury, unforced proportions, and artisan joinery.'
      );
      robotsMeta?.setAttribute('content', 'index, follow');
    } else if (currentPath === '/services') {
      document.title = 'Architectural Disciplines & Practice | KK Interiors & Designs';
      descMeta?.setAttribute(
        'content',
        'Explore our comprehensive residential interior architecture, bespoke millwork, and turnkey execution scopes.'
      );
      robotsMeta?.setAttribute('content', 'index, follow');
    } else if (currentPath === '/portfolio') {
      document.title = 'Curated Portfolio & Archives | KK Interiors & Designs';
      descMeta?.setAttribute(
        'content',
        'Selected private residences, penthouses, and bespoke living environments designed by KK Interiors & Designs.'
      );
      robotsMeta?.setAttribute('content', 'index, follow');
    } else if (currentPath === '/contact') {
      document.title = 'Atelier Inquiries & Contact | KK Interiors & Designs';
      descMeta?.setAttribute(
        'content',
        'Start an architectural conversation with KK Interiors & Designs. Book an atelier discovery consultation.'
      );
      robotsMeta?.setAttribute('content', 'index, follow');
    } else if (currentPath.startsWith('/projects/') && activeProject) {
      document.title = `${activeProject.title} | KK Interiors & Designs`;
      descMeta?.setAttribute(
        'content',
        activeProject.shortOverview || activeProject.tagline || activeProject.description.slice(0, 155)
      );
      robotsMeta?.setAttribute('content', 'index, follow');
    } else {
      document.title =
        siteSettings.seoTitle || 'KK Interiors & Designs | Quiet Luxury & Architectural Interiors';
      if (siteSettings.seoDescription) {
        descMeta?.setAttribute('content', siteSettings.seoDescription);
      }
      robotsMeta?.setAttribute('content', 'index, follow');
    }
  }, [currentPath, activeProject, siteSettings]);

  // Re-verify Supabase session when accessing /admin
  useEffect(() => {
    if (currentPath.startsWith('/admin')) {
      verifyAdminSession().then((verified) => {
        setAdminUser(verified);
      });
    }
  }, [currentPath]);

  const [returnPath, setReturnPath] = useState<string>('/portfolio');

  const navigateTo = (path: string, preserveScroll = false) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    if (!preserveScroll) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  const handleOpenProject = (project: Project) => {
    if (!currentPath.startsWith('/projects/')) {
      setReturnPath(currentPath);
    }
    if (window.location.pathname !== `/projects/${project.slug}`) {
      navigateTo(`/projects/${project.slug}`, true);
    }
  };

  const handleCloseProject = () => {
    if (window.location.pathname.startsWith('/projects/')) {
      navigateTo(returnPath || '/portfolio', true);
    }
  };

  const handleStartOpening = () => {
    setEntrancePhase('opening');
  };

  const handleDoorEnterComplete = () => {
    setEntrancePhase('entered');
  };

  const handleReplayDoor = () => {
    try {
      sessionStorage.removeItem('kk_door_opened');
    } catch {
      // ignore
    }
    setEntrancePhase('idle');
    navigateTo('/', false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleOpenEnquiry = (prefillType?: string) => {
    if (prefillType) {
      setEnquiryProjectType(prefillType);
    }
    if (currentPath === '/') {
      const contactElem = document.getElementById('contact');
      if (contactElem) {
        contactElem.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigateTo('/contact');
  };

  const handleExploreWork = () => {
    const projectsElem = document.getElementById('projects');
    if (projectsElem) {
      projectsElem.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigateTo('/portfolio');
    }
  };

  const handleDiscussSimilarProject = (projectTitle: string) => {
    handleOpenEnquiry(`Similar to ${projectTitle}`);
  };

  // =========================================================================
  // ROUTE: LEGAL DOCUMENTS (/privacy-policy & /terms-and-conditions)
  // =========================================================================
  if (currentPath === '/privacy-policy' || currentPath === '/terms-and-conditions') {
    const legalType = currentPath === '/privacy-policy' ? 'privacy' : 'terms';
    return (
      <LegalPage
        type={legalType}
        settings={siteSettings}
        onBackToSite={() => navigateTo('/')}
        onSwitchType={(nextType) =>
          navigateTo(nextType === 'privacy' ? '/privacy-policy' : '/terms-and-conditions')
        }
      />
    );
  }

  // =========================================================================
  // ROUTE: CLIENT ADMIN DASHBOARD (/admin)
  // =========================================================================
  if (currentPath.startsWith('/admin')) {
    if (!adminUser) {
      return (
        <AdminLogin
          onLoginSuccess={(user) => setAdminUser(user)}
          onReturnToSite={() => navigateTo('/')}
        />
      );
    }

    return (
      <AdminLayout
        user={adminUser}
        onLogout={() => setAdminUser(null)}
        onViewPublicSite={() => navigateTo('/')}
      />
    );
  }

  // Determine which page content to render based on currentPath
  const renderCurrentPage = () => {
    if (currentPath === '/about') {
      return (
        <AboutPage
          onOpenEnquiry={handleOpenEnquiry}
          onNavigate={navigateTo}
          settings={siteSettings}
        />
      );
    }

    if (currentPath === '/services') {
      return (
        <ServicesPage
          onOpenEnquiry={handleOpenEnquiry}
          onNavigate={navigateTo}
          settings={siteSettings}
        />
      );
    }

    if (currentPath === '/portfolio') {
      return (
        <PortfolioPage
          onOpenProject={handleOpenProject}
          onOpenEnquiry={handleOpenEnquiry}
          onNavigate={navigateTo}
          settings={siteSettings}
          projects={liveProjects}
          isLoading={!projectsLoaded}
          loadError={projectsError}
        />
      );
    }

    if (currentPath === '/contact') {
      return (
        <ContactPage
          settings={siteSettings}
          onOpenEnquiry={handleOpenEnquiry}
          onNavigate={navigateTo}
          initialProjectType={enquiryProjectType}
        />
      );
    }

    // Default: Root Home Page (/)
    return (
      <HomePage
        onOpenProject={handleOpenProject}
        onExploreWork={handleExploreWork}
        onOpenEnquiry={handleOpenEnquiry}
        siteSettings={siteSettings}
        entrancePhase={entrancePhase}
        liveProjects={liveProjects}
        onNavigate={navigateTo}
        initialProjectType={enquiryProjectType}
      />
    );
  };

  // =========================================================================
  // MAIN PUBLIC WEBSITE SHELL (Multi-Page Client Architecture)
  // =========================================================================
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#26201C] font-sans relative selection:bg-[#26201C] selection:text-[#FAF8F5]">
      {/* Opening film, mounted on the first visit to the root route */}
      {entrancePhase !== 'entered' && currentPath === '/' && (
        <CinematicIntro
          onStartOpening={handleStartOpening}
          onEnterComplete={handleDoorEnterComplete}
        />
      )}

      {/* Main Website Structure */}
      <div className="relative">
        {/* Navigation with coordinated entrance */}
        <Navigation
          onOpenEnquiry={handleOpenEnquiry}
          onReplayDoor={handleReplayDoor}
          isVisible={entrancePhase !== 'idle' || currentPath !== '/'}
          currentPath={currentPath}
          onNavigate={navigateTo}
        />

        {/* Dynamic Page Content */}
        <ScrollRevealRoot key={currentPath}>{renderCurrentPage()}</ScrollRevealRoot>

        {/* Minimal Editorial Footer */}
        <Footer
          onReplayDoor={handleReplayDoor}
          onOpenAdmin={() => navigateTo('/admin')}
          onOpenLegal={(doc) =>
            navigateTo(doc === 'privacy' ? '/privacy-policy' : '/terms-and-conditions')
          }
          onNavigate={navigateTo}
          settings={siteSettings}
        />

        {/* Floating WhatsApp Direct Contact Button (when configured) */}
        <WhatsAppButton
          settings={siteSettings}
          visible={entrancePhase === 'entered' && !activeProject}
        />

        {/* Project Details Dossier Modal */}
        <ProjectDetailsModal
          project={activeProject}
          onClose={handleCloseProject}
          onSelectProject={handleOpenProject}
          allProjects={liveProjects}
          onDiscussProject={handleDiscussSimilarProject}
        />
      </div>
    </div>
  );
}

export default App;
