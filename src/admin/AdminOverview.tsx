import React from 'react';
import type { EnquiryRecord, Project, Service } from '../types';
import { isSupabaseConfigured } from '../lib/supabase';
import {
  Inbox,
  Clock,
  Briefcase,
  CheckCircle2,
  Phone,
  Mail,
  ArrowRight,
  Database,
  Plus,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';

interface AdminOverviewProps {
  enquiries: EnquiryRecord[];
  projects: Project[];
  services: Service[];
  onSelectTab: (tab: 'enquiries' | 'projects' | 'services') => void;
  onOpenEnquiry: (enquiry: EnquiryRecord) => void;
  onAddNewProject: () => void;
  onAddNewService: () => void;
  onViewPublicSite: () => void;
}

export const AdminOverview: React.FC<AdminOverviewProps> = ({
  enquiries,
  projects,
  services,
  onSelectTab,
  onOpenEnquiry,
  onAddNewProject,
  onAddNewService,
  onViewPublicSite,
}) => {
  const isConfigured = isSupabaseConfigured();

  // Metric calculations
  const totalEnquiries = enquiries.length;
  const newEnquiries = enquiries.filter((e) => e.status === 'New').length;
  const contactedCustomers = enquiries.filter((e) => e.status === 'Contacted').length;
  const ongoingProjects = enquiries.filter(
    (e) => e.status === 'In Progress' || e.status === 'Meeting Scheduled'
  ).length;
  const completedProjects = enquiries.filter((e) => e.status === 'Completed').length;
  const publishedProjects = projects.filter((p) => p.is_published !== false).length;
  const activeServices = services.filter((s) => s.is_published !== false).length;

  const recentEnquiries = enquiries.slice(0, 5);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'New':
        return 'bg-amber-100 text-amber-900 border-amber-300 font-medium';
      case 'Meeting Scheduled':
        return 'bg-blue-100 text-blue-900 border-blue-300';
      case 'In Progress':
        return 'bg-emerald-100 text-emerald-900 border-emerald-300';
      case 'Contacted':
        return 'bg-purple-100 text-purple-900 border-purple-300';
      case 'Completed':
        return 'bg-stone-200 text-stone-800 border-stone-300';
      default:
        return 'bg-stone-100 text-stone-600 border-stone-200';
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Banner / Welcome */}
      <div className="bg-[#FAF8F5] border border-espresso/15 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs">
        <div>
          <div className="text-xs uppercase tracking-ultra font-sans text-taupe-dark mb-1">
            Studio Headquarters
          </div>
          <h1 className="font-serif text-2xl sm:text-4xl text-espresso font-light">
            Studio Overview
          </h1>
          <p className="font-sans text-xs sm:text-sm text-espresso/70 mt-1 max-w-xl">
            Welcome to your KK Interiors &amp; Designs administration dashboard. Review incoming client inquiries, update portfolio works, and manage studio services.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onAddNewProject}
            className="inline-flex items-center space-x-2 px-4 py-2.5 bg-espresso text-ivory hover:bg-espresso-light text-xs font-sans uppercase tracking-ultra transition-all"
          >
            <Plus className="w-3.5 h-3.5 text-brass" />
            <span>Add Project</span>
          </button>

          <button
            type="button"
            onClick={onAddNewService}
            className="inline-flex items-center space-x-2 px-4 py-2.5 bg-[#EAE2D5] text-espresso hover:bg-[#DDD3C2] text-xs font-sans uppercase tracking-ultra transition-all"
          >
            <Plus className="w-3.5 h-3.5 text-espresso" />
            <span>Add Service</span>
          </button>

          <button
            type="button"
            onClick={onViewPublicSite}
            className="inline-flex items-center space-x-1.5 px-4 py-2.5 border border-espresso/20 text-espresso hover:border-espresso text-xs font-sans uppercase tracking-ultra transition-all"
          >
            <span>View Website</span>
            <ExternalLink className="w-3.5 h-3.5 text-taupe-dark" />
          </button>
        </div>
      </div>

      {/* Database Connection Notice (Explains clearly if in demo mode or connected) */}
      {!isConfigured ? (
        <div className="p-4 sm:p-5 bg-amber-50/80 border border-amber-200 text-amber-900 text-xs font-sans flex items-start justify-between gap-4">
          <div className="flex items-start space-x-3">
            <Database className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-amber-950">
                Supabase Cloud Database: Demo / Offline Mode Active
              </p>
              <p className="mt-1 text-amber-800/90 leading-relaxed">
                The dashboard is currently running in local storage mode with realistic seed data. To connect your live Supabase cloud database, provide your <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">VITE_SUPABASE_URL</code> and <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">VITE_SUPABASE_ANON_KEY</code> in your <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">.env</code> file. Check <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">CLIENT_GUIDE.md</code> for 3-minute setup instructions.
              </p>
            </div>
          </div>
          <span className="shrink-0 px-2 py-1 bg-amber-200/80 text-amber-900 text-[10px] uppercase font-mono tracking-wider">
            Demo Mode
          </span>
        </div>
      ) : (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-sans flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span className="font-medium">Connected to Live Supabase PostgreSQL Database &amp; Storage</span>
          </div>
          <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] uppercase font-mono tracking-wider">
            Live Database
          </span>
        </div>
      )}

      {/* Summary Cards (6 Key Metrics) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Total Enquiries */}
        <div
          onClick={() => onSelectTab('enquiries')}
          className="bg-white border border-espresso/15 p-6 cursor-pointer hover:border-brass hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-[#FAF8F5] text-espresso border border-espresso/20 flex items-center justify-center">
              <Inbox className="w-5 h-5 text-brass" />
            </div>
            <span className="text-[11px] font-sans text-taupe-dark">All Time</span>
          </div>
          <div className="font-serif text-3xl sm:text-4xl text-espresso font-light">
            {totalEnquiries}
          </div>
          <div className="text-xs font-sans uppercase tracking-ultra text-taupe-dark mt-1 flex items-center justify-between">
            <span>Total Enquiries</span>
            <ChevronRight className="w-3.5 h-3.5 text-taupe group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* New Enquiries */}
        <div
          onClick={() => onSelectTab('enquiries')}
          className="bg-white border border-espresso/15 p-6 cursor-pointer hover:border-brass hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-amber-50 text-amber-900 border border-amber-200 flex items-center justify-center">
              <Inbox className="w-5 h-5 text-amber-700" />
            </div>
            {newEnquiries > 0 && (
              <span className="px-2 py-0.5 bg-amber-500 text-white text-[10px] font-medium tracking-wider uppercase">
                Needs Attention
              </span>
            )}
          </div>
          <div className="font-serif text-3xl sm:text-4xl text-espresso font-light">
            {newEnquiries}
          </div>
          <div className="text-xs font-sans uppercase tracking-ultra text-taupe-dark mt-1 flex items-center justify-between">
            <span>New Enquiries</span>
            <ChevronRight className="w-3.5 h-3.5 text-taupe group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Contacted Customers */}
        <div
          onClick={() => onSelectTab('enquiries')}
          className="bg-white border border-espresso/15 p-6 cursor-pointer hover:border-brass hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-purple-50 text-purple-900 border border-purple-200 flex items-center justify-center">
              <Phone className="w-5 h-5 text-purple-700" />
            </div>
            <span className="text-[11px] font-sans text-taupe-dark">Initial Outreach</span>
          </div>
          <div className="font-serif text-3xl sm:text-4xl text-espresso font-light">
            {contactedCustomers}
          </div>
          <div className="text-xs font-sans uppercase tracking-ultra text-taupe-dark mt-1 flex items-center justify-between">
            <span>Contacted Customers</span>
            <ChevronRight className="w-3.5 h-3.5 text-taupe group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Ongoing Client Projects */}
        <div
          onClick={() => onSelectTab('enquiries')}
          className="bg-white border border-espresso/15 p-6 cursor-pointer hover:border-brass hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-blue-50 text-blue-900 border border-blue-200 flex items-center justify-center">
              <Clock className="w-5 h-5 text-blue-700" />
            </div>
            <span className="text-[11px] font-sans text-taupe-dark">
              Scheduled / Active
            </span>
          </div>
          <div className="font-serif text-3xl sm:text-4xl text-espresso font-light">
            {ongoingProjects}
          </div>
          <div className="text-xs font-sans uppercase tracking-ultra text-taupe-dark mt-1 flex items-center justify-between">
            <span>Ongoing Projects</span>
            <ChevronRight className="w-3.5 h-3.5 text-taupe group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Completed Projects & Portfolio */}
        <div
          onClick={() => onSelectTab('projects')}
          className="bg-white border border-espresso/15 p-6 cursor-pointer hover:border-brass hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-[#FAF8F5] text-espresso border border-espresso/20 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-brass" />
            </div>
            <span className="text-[11px] font-sans text-taupe-dark">
              {publishedProjects} Portfolio Works
            </span>
          </div>
          <div className="font-serif text-3xl sm:text-4xl text-espresso font-light">
            {completedProjects}
          </div>
          <div className="text-xs font-sans uppercase tracking-ultra text-taupe-dark mt-1 flex items-center justify-between">
            <span>Completed Projects</span>
            <ChevronRight className="w-3.5 h-3.5 text-taupe group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Services */}
        <div
          onClick={() => onSelectTab('services')}
          className="bg-white border border-espresso/15 p-6 cursor-pointer hover:border-brass hover:shadow-md transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-emerald-50 text-emerald-900 border border-emerald-200 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-700" />
            </div>
            <span className="text-[11px] font-sans text-taupe-dark">
              {activeServices} Active
            </span>
          </div>
          <div className="font-serif text-3xl sm:text-4xl text-espresso font-light">
            {services.length}
          </div>
          <div className="text-xs font-sans uppercase tracking-ultra text-taupe-dark mt-1 flex items-center justify-between">
            <span>Studio Services</span>
            <ChevronRight className="w-3.5 h-3.5 text-taupe group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>

      {/* Recent Enquiries Section */}
      <div className="bg-white border border-espresso/15 p-6 sm:p-8 shadow-xs">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-espresso/10">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl text-espresso font-light">
              Recently Received Inquiries
            </h2>
            <p className="text-xs font-sans text-taupe-dark mt-0.5">
              Prospective clients who reached out through your website contact form.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab('enquiries')}
            className="text-xs font-sans uppercase tracking-ultra text-espresso hover:text-brass transition-colors inline-flex items-center space-x-1"
          >
            <span>View All ({totalEnquiries})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {recentEnquiries.length === 0 ? (
          <div className="py-12 text-center text-taupe-dark">
            <Inbox className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="font-sans text-sm">No client inquiries received yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead>
                <tr className="border-b border-espresso/10 text-taupe-dark uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-3">Client</th>
                  <th className="py-3 px-3">Project Type</th>
                  <th className="py-3 px-3">Location</th>
                  <th className="py-3 px-3">Budget</th>
                  <th className="py-3 px-3">Date</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-espresso/5">
                {recentEnquiries.map((enq) => (
                  <tr
                    key={enq.id}
                    className="hover:bg-[#FAF8F5] transition-colors cursor-pointer group"
                    onClick={() => onOpenEnquiry(enq)}
                  >
                    <td className="py-4 px-3 font-medium text-espresso">
                      <div>{enq.fullName}</div>
                      <div className="text-[11px] text-taupe-dark font-normal">{enq.email}</div>
                    </td>
                    <td className="py-4 px-3 text-espresso/80">{enq.projectType}</td>
                    <td className="py-4 px-3 text-espresso/80">{enq.propertyLocation}</td>
                    <td className="py-4 px-3 text-espresso/80">{enq.approximateBudget}</td>
                    <td className="py-4 px-3 text-taupe-dark font-mono text-[11px]">
                      {new Date(enq.created_at).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </td>
                    <td className="py-4 px-3">
                      <span
                        className={`inline-block px-2.5 py-0.5 border text-[10px] tracking-wide uppercase ${getStatusBadge(
                          enq.status
                        )}`}
                      >
                        {enq.status}
                      </span>
                    </td>
                    <td className="py-4 px-3 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="inline-flex items-center space-x-2">
                        <a
                          href={`tel:${enq.phone.replace(/\s+/g, '')}`}
                          title="Call Client"
                          className="p-1.5 hover:bg-espresso hover:text-white transition-colors border border-espresso/10 text-espresso"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={`mailto:${enq.email}?subject=Regarding Your Design Inquiry - KK Interiors & Designs`}
                          title="Email Client"
                          className="p-1.5 hover:bg-espresso hover:text-white transition-colors border border-espresso/10 text-espresso"
                        >
                          <Mail className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => onOpenEnquiry(enq)}
                          className="px-2.5 py-1 bg-espresso text-ivory hover:bg-espresso-light text-[11px] uppercase font-sans tracking-wide"
                        >
                          Open
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
