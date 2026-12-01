import React, { useState, useEffect } from 'react';
import type {
  AdminUser,
  EnquiryRecord,
  Project,
  Service,
  EnquiryStatus,
  SiteSettings,
  Testimonial,
  StudioInfo,
  MaterialItem,
  ProjectVideo,
  PackageTier,
} from '../types';
import { AdminOverview } from './AdminOverview';
import { AdminEnquiries } from './AdminEnquiries';
import { AdminProjects } from './AdminProjects';
import { AdminServices } from './AdminServices';
import { AdminSettings } from './AdminSettings';
import { AdminTestimonials } from './AdminTestimonials';
import { AdminStudio } from './AdminStudio';
import { AdminVideos } from './AdminVideos';
import { AdminPackages } from './AdminPackages';
import {
  getAllEnquiries,
  updateEnquiryStatus,
  updateEnquiryNotes,
  deleteEnquiry,
} from '../services/enquiriesService';
import {
  getAllProjects,
  createProject,
  updateProject,
  toggleProjectPublish,
  deleteProject,
  syncVerifiedArchiveToSupabase,
} from '../services/projectsService';
import {
  getAllServices,
  createService,
  updateService,
  toggleServicePublish,
  deleteService,
} from '../services/servicesService';
import {
  defaultSiteSettings,
  getSiteSettings,
  updateSiteSettings,
} from '../services/settingsService';
import {
  getAllTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from '../services/testimonialsService';
import { defaultStudioInfo, getStudioInfo, updateStudioInfo } from '../services/studioInfoService';
import {
  getAllMaterials,
  createMaterial,
  updateMaterial,
  deleteMaterial,
} from '../services/materialsService';
import {
  getAllVideos,
  createProjectVideo,
  updateProjectVideo,
  deleteProjectVideo,
} from '../services/videosService';
import {
  defaultPackagesSeed,
  getAllPackagesAdmin,
  savePackageTier,
} from '../services/packagesService';
import { logoutAdmin } from '../services/authService';
import { isSupabaseConfigured } from '../lib/supabase';
import {
  LayoutDashboard,
  Inbox,
  Briefcase,
  CheckCircle2,
  Settings,
  LogOut,
  ExternalLink,
  Database,
  Menu,
  X,
  HelpCircle,
  Copy,
  Check,
  MessageSquareQuote,
  Building2,
  Film,
  Layers3,
} from 'lucide-react';

interface AdminLayoutProps {
  user: AdminUser;
  onLogout: () => void;
  onViewPublicSite: () => void;
}

type AdminTab =
  | 'overview'
  | 'enquiries'
  | 'projects'
  | 'reviews'
  | 'studio'
  | 'services'
  | 'videos'
  | 'packages'
  | 'settings';

export const AdminLayout: React.FC<AdminLayoutProps> = ({ user, onLogout, onViewPublicSite }) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [studioInfo, setStudioInfo] = useState<StudioInfo>(defaultStudioInfo);
  const [materials, setMaterials] = useState<MaterialItem[]>([]);
  const [videos, setVideos] = useState<ProjectVideo[]>([]);
  const [packages, setPackages] = useState<PackageTier[]>(defaultPackagesSeed);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(defaultSiteSettings);
  const [selectedEnquiryId, setSelectedEnquiryId] = useState<string | null>(null);
  const [openNewProjectOnMount, setOpenNewProjectOnMount] = useState(false);
  const [openNewServiceOnMount, setOpenNewServiceOnMount] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [copiedEnv, setCopiedEnv] = useState(false);
  const [adminDataError, setAdminDataError] = useState<string | null>(null);

  const isConfigured = isSupabaseConfigured();

  // Load live data
  const refreshAllData = async () => {
    try {
      const [enqs, projs, srvs, revs, info, mats, vids, pkgs, settings] = await Promise.all([
        getAllEnquiries(),
        getAllProjects(),
        getAllServices(),
        getAllTestimonials(),
        getStudioInfo(),
        getAllMaterials(),
        getAllVideos(),
        getAllPackagesAdmin(),
        getSiteSettings(),
      ]);
      setEnquiries(enqs);
      setProjects(projs);
      setServices(srvs);
      setTestimonials(revs);
      setStudioInfo(info);
      setMaterials(mats);
      setVideos(vids);
      setPackages(pkgs);
      setSiteSettings(settings);
      setAdminDataError(null);
    } catch (err: any) {
      console.error('Error refreshing admin data:', err);
      setAdminDataError(err?.message || 'Unable to load records from Supabase.');
    }
  };

  useEffect(() => {
    refreshAllData();

    const handleUpdated = () => refreshAllData();
    const events = [
      'kk_enquiries_updated',
      'kk_projects_updated',
      'kk_services_updated',
      'kk_testimonials_updated',
      'kk_studio_info_updated',
      'kk_materials_updated',
      'kk_videos_updated',
      'kk_packages_updated',
      'kk_settings_updated',
    ];
    events.forEach((ev) => window.addEventListener(ev, handleUpdated));
    return () => {
      events.forEach((ev) => window.removeEventListener(ev, handleUpdated));
    };
  }, []);

  const newEnquiriesCount = enquiries.filter((e) => e.status === 'New').length;

  const handleLogoutClick = async () => {
    if (window.confirm('Are you sure you want to log out of the administration dashboard?')) {
      await logoutAdmin();
      onLogout();
    }
  };

  const copyEnvSample = () => {
    navigator.clipboard.writeText(`VITE_SUPABASE_URL=https://your-project-id.supabase.co\nVITE_SUPABASE_ANON_KEY=your-anon-public-key-here`);
    setCopiedEnv(true);
    setTimeout(() => setCopiedEnv(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#F5F1E9] text-[#29231F] font-sans flex flex-col justify-between">
      {/* =====================================================================
          TOP NAVIGATION BAR
      ====================================================================== */}
      <header className="bg-espresso text-ivory sticky top-0 z-40 border-b border-[#3C3026] shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left: Studio Brand Monogram */}
            <div className="flex items-center space-x-6">
              <div
                onClick={() => setActiveTab('overview')}
                className="cursor-pointer flex items-center space-x-2.5 group"
              >
                <div className="w-9 h-9 rounded-full bg-[#FAF8F5] p-0.5 border border-brass/50 flex items-center justify-center shrink-0">
                  <img
                    src="/assets/kk-logo.png"
                    alt="KK Interior Design Studio"
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="text-brass/60">•</span>
                <span className="text-[11px] font-sans tracking-ultra uppercase text-cream/90 font-medium hidden sm:inline">
                  Studio Administration
                </span>
              </div>

              {/* Desktop Navigation Tabs — Compact Secondary Strip */}
              <div className="hidden lg:flex items-center space-x-1">
                {(
                  [
                    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
                    { id: 'enquiries', label: 'Enquiries', icon: Inbox, badge: newEnquiriesCount },
                    { id: 'projects', label: 'Projects', icon: Briefcase },
                    { id: 'reviews', label: 'Reviews', icon: MessageSquareQuote },
                    { id: 'studio', label: 'Studio', icon: Building2 },
                    { id: 'services', label: 'Services', icon: CheckCircle2 },
                    { id: 'videos', label: 'Videos', icon: Film },
                    { id: 'packages', label: 'Packages', icon: Layers3 },
                    { id: 'settings', label: 'Settings', icon: Settings },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-2.5 py-1.5 text-[11px] font-sans uppercase tracking-wider transition-colors flex items-center space-x-1.5 whitespace-nowrap ${
                        isActive
                          ? 'text-white border-b-2 border-brass font-medium'
                          : 'text-cream/70 hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span>{tab.label}</span>
                      {'badge' in tab && tab.badge ? (
                        <span className="ml-0.5 px-1.5 py-0.2 bg-amber-500 text-espresso text-[10px] font-mono font-bold rounded-full">
                          {tab.badge}
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Status Pill, User Info, Public Website link, Logout */}
            <div className="flex items-center space-x-3 sm:space-x-4">
              {/* Database Status Button */}
              <button
                type="button"
                onClick={() => setShowConfigModal(true)}
                className={`hidden lg:inline-flex items-center space-x-1.5 px-2.5 py-1 text-[11px] font-sans uppercase tracking-wider border transition-colors ${
                  isConfigured
                    ? 'border-emerald-600/50 text-emerald-400 bg-emerald-950/40 hover:bg-emerald-950/80'
                    : 'border-amber-500/50 text-amber-300 bg-amber-950/40 hover:bg-amber-950/80'
                }`}
                title="Click to view database setup status & credentials guide"
              >
                <Database className="w-3 h-3" />
                <span>{isConfigured ? 'Supabase Live' : 'Demo Mode'}</span>
                <HelpCircle className="w-3 h-3 opacity-70" />
              </button>

              {/* View Public Website */}
              <button
                type="button"
                onClick={onViewPublicSite}
                className="hidden sm:inline-flex items-center space-x-1 text-xs font-sans text-cream/70 hover:text-white uppercase tracking-wider py-1 px-2 border border-cream/20 hover:border-cream/50 transition-colors"
              >
                <span>Website</span>
                <ExternalLink className="w-3 h-3" />
              </button>

              {/* User Email Pill */}
              <span className="hidden xl:inline text-xs text-taupe font-mono">
                {user.email}
              </span>

              {/* Logout Button */}
              <button
                type="button"
                onClick={handleLogoutClick}
                className="inline-flex items-center space-x-1.5 text-xs font-sans uppercase tracking-wider px-3 py-1.5 bg-[#1F1915] hover:bg-[#2C231E] text-cream/90 hover:text-white border border-[#44382F] transition-colors"
                title="Log out of administration portal"
              >
                <LogOut className="w-3.5 h-3.5 text-brass" />
                <span className="hidden sm:inline">Log Out</span>
              </button>

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-1.5 text-cream hover:text-white"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-[#3C3026] bg-[#1C1714] p-4 space-y-1.5">
            {(
              [
                { id: 'overview', label: 'Overview', icon: LayoutDashboard },
                { id: 'enquiries', label: `Enquiries (${enquiries.length})`, icon: Inbox },
                { id: 'projects', label: `Projects (${projects.length})`, icon: Briefcase },
                { id: 'reviews', label: `Reviews (${testimonials.length})`, icon: MessageSquareQuote },
                { id: 'studio', label: `Studio & Materials (${materials.length})`, icon: Building2 },
                { id: 'services', label: `Services (${services.length})`, icon: CheckCircle2 },
                { id: 'videos', label: `Transition Videos (${videos.length})`, icon: Film },
                { id: 'packages', label: `Packages (${packages.length})`, icon: Layers3 },
                { id: 'settings', label: 'Website Settings', icon: Settings },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full text-left py-2 px-3 text-xs uppercase tracking-wider text-cream flex items-center justify-between hover:bg-white/5"
                >
                  <span>{item.label}</span>
                  <Icon className="w-4 h-4 text-brass" />
                </button>
              );
            })}

            <div className="pt-2 border-t border-[#3C3026] flex items-center justify-between">
              <button
                type="button"
                onClick={onViewPublicSite}
                className="text-xs uppercase font-sans text-brass"
              >
                ← Return to Public Website
              </button>
              <button
                type="button"
                onClick={() => setShowConfigModal(true)}
                className="text-xs uppercase font-sans text-taupe"
              >
                Database Guide
              </button>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          MAIN CONTENT AREA
      ====================================================================== */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {adminDataError && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-900 text-xs font-sans rounded-xs">
            <strong>Database Sync Notice:</strong> {adminDataError}
          </div>
        )}
        {activeTab === 'overview' && (
          <AdminOverview
            enquiries={enquiries}
            projects={projects}
            services={services}
            onSelectTab={(tab) => setActiveTab(tab)}
            onOpenEnquiry={(enq) => {
              setSelectedEnquiryId(enq.id);
              setActiveTab('enquiries');
            }}
            onAddNewProject={() => {
              setOpenNewProjectOnMount(true);
              setActiveTab('projects');
            }}
            onAddNewService={() => {
              setOpenNewServiceOnMount(true);
              setActiveTab('services');
            }}
            onViewPublicSite={onViewPublicSite}
          />
        )}

        {activeTab === 'enquiries' && (
          <AdminEnquiries
            enquiries={enquiries}
            initialSelectedEnquiryId={selectedEnquiryId}
            onClearInitialSelected={() => setSelectedEnquiryId(null)}
            onUpdateStatus={async (id: string, st: EnquiryStatus) => {
              await updateEnquiryStatus(id, st);
              await refreshAllData();
            }}
            onUpdateNotes={async (id: string, notes: string) => {
              await updateEnquiryNotes(id, notes);
              await refreshAllData();
            }}
            onDeleteEnquiry={async (id: string) => {
              await deleteEnquiry(id);
              await refreshAllData();
            }}
          />
        )}

        {activeTab === 'projects' && (
          <AdminProjects
            projects={projects}
            initialOpenNew={openNewProjectOnMount}
            onClearOpenNew={() => setOpenNewProjectOnMount(false)}
            onSaveProject={async (projData) => {
              const res = projData.id
                ? await updateProject(projData.id, projData)
                : await createProject(projData as any);
              if (!res.success) {
                throw new Error(res.error || 'Could not save project to Supabase.');
              }
              await refreshAllData();
            }}
            onTogglePublish={async (id, isPub) => {
              const res = await toggleProjectPublish(id, isPub);
              if (!res.success) {
                throw new Error(res.error || 'Could not update publication status.');
              }
              await refreshAllData();
            }}
            onDeleteProject={async (id) => {
              const res = await deleteProject(id);
              if (!res.success) {
                throw new Error(res.error || 'Could not delete project from Supabase.');
              }
              await refreshAllData();
            }}
            onReorder={async (reordered) => {
              setProjects(reordered);
              for (const p of reordered) {
                const res = await updateProject(p.id, { display_order: p.display_order });
                if (!res.success) {
                  throw new Error(res.error || 'Could not save project order.');
                }
              }
              await refreshAllData();
            }}
            onSyncVerifiedArchive={async () => {
              const res = await syncVerifiedArchiveToSupabase();
              await refreshAllData();
              return res;
            }}
          />
        )}

        {activeTab === 'services' && (
          <AdminServices
            services={services}
            initialOpenNew={openNewServiceOnMount}
            onClearOpenNew={() => setOpenNewServiceOnMount(false)}
            onSaveService={async (srvData) => {
              if (srvData.id) {
                await updateService(srvData.id, srvData);
              } else {
                await createService(srvData as any);
              }
              await refreshAllData();
            }}
            onTogglePublish={async (id, isPub) => {
              await toggleServicePublish(id, isPub);
              await refreshAllData();
            }}
            onDeleteService={async (id) => {
              await deleteService(id);
              await refreshAllData();
            }}
            onReorder={async (reordered) => {
              setServices(reordered);
              for (const s of reordered) {
                await updateService(s.id, { display_order: s.display_order });
              }
              await refreshAllData();
            }}
          />
        )}

        {activeTab === 'reviews' && (
          <AdminTestimonials
            testimonials={testimonials}
            projects={projects}
            onCreate={async (item) => {
              await createTestimonial(item);
              await refreshAllData();
            }}
            onUpdate={async (id, updates) => {
              await updateTestimonial(id, updates);
              await refreshAllData();
            }}
            onDelete={async (id) => {
              await deleteTestimonial(id);
              await refreshAllData();
            }}
          />
        )}

        {activeTab === 'studio' && (
          <AdminStudio
            studioInfo={studioInfo}
            materials={materials}
            onSaveStudioInfo={async (updates) => {
              const res = await updateStudioInfo(updates);
              if (res.success) await refreshAllData();
              return res;
            }}
            onCreateMaterial={async (item) => {
              await createMaterial(item);
              await refreshAllData();
            }}
            onUpdateMaterial={async (id, updates) => {
              await updateMaterial(id, updates);
              await refreshAllData();
            }}
            onDeleteMaterial={async (id) => {
              await deleteMaterial(id);
              await refreshAllData();
            }}
          />
        )}

        {activeTab === 'videos' && (
          <AdminVideos
            videos={videos}
            projects={projects}
            onCreate={async (item) => {
              await createProjectVideo(item);
              await refreshAllData();
            }}
            onUpdate={async (id, updates) => {
              await updateProjectVideo(id, updates);
              await refreshAllData();
            }}
            onDelete={async (id) => {
              await deleteProjectVideo(id);
              await refreshAllData();
            }}
          />
        )}

        {activeTab === 'packages' && (
          <AdminPackages
            packages={packages}
            onSavePackage={async (pkg) => {
              const res = await savePackageTier(pkg);
              if (res.success) await refreshAllData();
              return res;
            }}
          />
        )}

        {activeTab === 'settings' && (
          <AdminSettings
            settings={siteSettings}
            onSaveSettings={async (updates) => {
              const res = await updateSiteSettings(updates);
              if (res.success) {
                await refreshAllData();
              }
              return res;
            }}
          />
        )}
      </main>

      {/* =====================================================================
          DATABASE SETUP & CREDENTIALS MODAL
      ====================================================================== */}
      {showConfigModal && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FAF8F5] border border-espresso/20 max-w-xl w-full shadow-2xl p-6 sm:p-8 relative my-8 animate-fadeIn font-sans">
            <div className="flex items-center justify-between border-b border-espresso/15 pb-4 mb-5">
              <div className="flex items-center space-x-2.5">
                <Database className="w-5 h-5 text-brass" />
                <h3 className="font-serif text-2xl text-espresso font-light">
                  Supabase Database Integration
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowConfigModal(false)}
                className="p-1 text-taupe hover:text-espresso"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Current Status */}
            <div className="mb-5 p-3.5 bg-white border border-espresso/15 flex items-center justify-between text-xs">
              <span className="text-espresso font-medium">Current Status:</span>
              {isConfigured ? (
                <span className="text-emerald-700 font-medium flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Supabase Live Connected</span>
                </span>
              ) : (
                <span className="text-amber-800 font-medium">
                  Demo Mode (Local Offline Storage)
                </span>
              )}
            </div>

            <div className="space-y-4 text-xs text-espresso/80 leading-relaxed">
              <p>
                To connect your live cloud database hosted on <strong>Supabase</strong>:
              </p>

              <ol className="list-decimal pl-5 space-y-2">
                <li>
                  Sign up for free at <a href="https://supabase.com" target="_blank" rel="noreferrer" className="text-brass underline font-medium">supabase.com</a> and create a project named <code className="bg-espresso/5 px-1 font-mono">kk-interiors</code>.
                </li>
                <li>
                  Go to <strong>SQL Editor</strong> in Supabase, open <code className="bg-espresso/5 px-1 font-mono">supabase/schema.sql</code> from this project, and click <strong>Run</strong>. This creates all tables, Row Level Security policies, and storage buckets.
                </li>
                <li>
                  Go to <strong>Project Settings → API</strong>, copy your Project URL and Anon Public Key.
                </li>
                <li>
                  Create or edit your <code className="bg-espresso/5 px-1 font-mono">.env</code> file in the website root:
                </li>
              </ol>

              {/* Code snippet */}
              <div className="relative bg-espresso text-cream p-4 font-mono text-[11px] rounded-none my-3">
                <button
                  type="button"
                  onClick={copyEnvSample}
                  className="absolute right-3 top-3 px-2 py-1 bg-[#3C3026] hover:bg-[#4E3E32] text-cream text-[10px] font-sans uppercase flex items-center space-x-1"
                >
                  {copiedEnv ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-brass" />}
                  <span>{copiedEnv ? 'Copied' : 'Copy'}</span>
                </button>
                <pre className="overflow-x-auto">
{`VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key-here`}
                </pre>
              </div>

              <p className="text-taupe-dark italic">
                * Note: The full non-technical handbook is available in <code className="font-mono bg-espresso/5 px-1">CLIENT_GUIDE.md</code>.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-espresso/15 flex justify-end">
              <button
                type="button"
                onClick={() => setShowConfigModal(false)}
                className="px-6 py-2 bg-espresso text-ivory text-xs uppercase tracking-ultra font-sans font-medium"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          FOOTER
      ====================================================================== */}
      <footer className="bg-white border-t border-espresso/15 py-4 px-6 text-center text-xs font-sans text-taupe-dark">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            © {new Date().getFullYear()} KK Interiors &amp; Designs • Confidential Administrative Portal
          </span>
          <span className="font-mono text-[10px] text-taupe">
            Security: Supabase Row Level Security (RLS) Active
          </span>
        </div>
      </footer>
    </div>
  );
};
