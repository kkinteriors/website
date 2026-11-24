import React, { useState, useEffect } from 'react';
import type { EnquiryRecord, EnquiryStatus } from '../types';
import { buildWhatsAppUrl } from '../services/settingsService';
import {
  Search,
  Phone,
  Mail,
  MapPin,
  Clock,
  Trash2,
  CheckCircle2,
  X,
  Save,
  MessageSquare,
  MessageCircle,
  AlertTriangle,
} from 'lucide-react';

interface AdminEnquiriesProps {
  enquiries: EnquiryRecord[];
  initialSelectedEnquiryId?: string | null;
  onClearInitialSelected?: () => void;
  onUpdateStatus: (id: string, status: EnquiryStatus) => Promise<void>;
  onUpdateNotes: (id: string, notes: string) => Promise<void>;
  onDeleteEnquiry: (id: string) => Promise<void>;
}

const ALL_STATUSES: EnquiryStatus[] = [
  'New',
  'Contacted',
  'Meeting Scheduled',
  'In Progress',
  'Completed',
  'Not Proceeding',
];

export const AdminEnquiries: React.FC<AdminEnquiriesProps> = ({
  enquiries,
  initialSelectedEnquiryId,
  onClearInitialSelected,
  onUpdateStatus,
  onUpdateNotes,
  onDeleteEnquiry,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeModalEnquiry, setActiveModalEnquiry] = useState<EnquiryRecord | null>(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [isSavingNotes, setIsSavingNotes] = useState(false);
  const [notesSavedNotice, setNotesSavedNotice] = useState(false);
  const [enquiryToDelete, setEnquiryToDelete] = useState<EnquiryRecord | null>(null);

  useEffect(() => {
    if (initialSelectedEnquiryId) {
      const match = enquiries.find((e) => e.id === initialSelectedEnquiryId);
      if (match) {
        setActiveModalEnquiry(match);
        setNotesDraft(match.admin_notes || '');
        setNotesSavedNotice(false);
      }
      onClearInitialSelected?.();
    }
  }, [initialSelectedEnquiryId, enquiries, onClearInitialSelected]);

  // Filter and search logic
  const filtered = enquiries.filter((e) => {
    const matchesFilter = selectedFilter === 'All' || e.status === selectedFilter;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      e.fullName.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q) ||
      e.phone.toLowerCase().includes(q) ||
      e.propertyLocation.toLowerCase().includes(q) ||
      e.projectType.toLowerCase().includes(q);

    return matchesFilter && matchesSearch;
  });

  const handleOpenDetailModal = (item: EnquiryRecord) => {
    setActiveModalEnquiry(item);
    setNotesDraft(item.admin_notes || '');
    setNotesSavedNotice(false);
  };

  const handleStatusChange = async (enquiryId: string, newStatus: EnquiryStatus) => {
    await onUpdateStatus(enquiryId, newStatus);
    if (activeModalEnquiry && activeModalEnquiry.id === enquiryId) {
      setActiveModalEnquiry({ ...activeModalEnquiry, status: newStatus });
    }
  };

  const handleSaveNotes = async () => {
    if (!activeModalEnquiry) return;
    setIsSavingNotes(true);
    await onUpdateNotes(activeModalEnquiry.id, notesDraft);
    setIsSavingNotes(false);
    setNotesSavedNotice(true);
    setTimeout(() => setNotesSavedNotice(false), 3000);
  };

  const confirmDelete = async () => {
    if (!enquiryToDelete) return;
    await onDeleteEnquiry(enquiryToDelete.id);
    if (activeModalEnquiry?.id === enquiryToDelete.id) {
      setActiveModalEnquiry(null);
    }
    setEnquiryToDelete(null);
  };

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
      case 'Not Proceeding':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-stone-100 text-stone-600 border-stone-200';
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl text-espresso font-light">
            Customer Enquiries
          </h1>
          <p className="text-xs font-sans text-taupe-dark mt-1">
            Manage incoming project requests, update communication status, and keep studio notes.
          </p>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="bg-white border border-espresso/15 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Status Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            {['All', ...ALL_STATUSES].map((st) => {
              const count =
                st === 'All' ? enquiries.length : enquiries.filter((e) => e.status === st).length;
              const isActive = selectedFilter === st;

              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setSelectedFilter(st)}
                  className={`px-3 py-1.5 text-xs font-sans uppercase tracking-wider transition-all border ${
                    isActive
                      ? 'bg-espresso text-ivory border-espresso font-medium shadow-xs'
                      : 'bg-[#FAF8F5] text-espresso/70 border-espresso/15 hover:border-espresso/40'
                  }`}
                >
                  <span>{st}</span>
                  <span className={`ml-1.5 text-[10px] ${isActive ? 'text-brass' : 'text-taupe'}`}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative min-w-[260px]">
            <Search className="w-4 h-4 text-taupe-dark absolute left-3 top-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email, city..."
              className="w-full pl-9 pr-8 py-2 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso placeholder-taupe/60 focus:outline-none focus:border-espresso"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2.5 text-taupe hover:text-espresso"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Enquiries Table (Desktop) / Cards (Mobile) */}
      <div className="bg-white border border-espresso/15 shadow-xs overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-taupe-dark">
            <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-40 text-taupe" />
            <p className="font-serif text-lg text-espresso mb-1">No enquiries found</p>
            <p className="font-sans text-xs">
              {searchQuery
                ? 'Try a different search term or clear the filter.'
                : 'No customer enquiries in this category yet.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-sans">
              <thead>
                <tr className="bg-[#FAF8F5] border-b border-espresso/10 text-taupe-dark uppercase tracking-wider text-[11px]">
                  <th className="py-3.5 px-4 font-medium">Customer Name</th>
                  <th className="py-3.5 px-4 font-medium">Phone Number</th>
                  <th className="py-3.5 px-4 font-medium">Project Scope</th>
                  <th className="py-3.5 px-4 font-medium">Location</th>
                  <th className="py-3.5 px-4 font-medium">Date Received</th>
                  <th className="py-3.5 px-4 font-medium">Status</th>
                  <th className="py-3.5 px-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-espresso/5">
                {filtered.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-[#FAF8F5]/80 transition-colors cursor-pointer group"
                    onClick={() => handleOpenDetailModal(item)}
                  >
                    {/* Customer */}
                    <td className="py-4 px-4 font-medium text-espresso">
                      <div className="flex items-center space-x-2">
                        {item.status === 'New' && (
                          <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                        )}
                        <span>{item.fullName}</span>
                      </div>
                      <div className="text-[11px] text-taupe-dark font-normal pl-4">
                        {item.email}
                      </div>
                    </td>

                    {/* Phone */}
                    <td className="py-4 px-4 text-espresso font-mono text-[11px]">
                      {item.phone}
                    </td>

                    {/* Project Type */}
                    <td className="py-4 px-4 text-espresso/80">
                      <div>{item.projectType}</div>
                      <div className="text-[10px] text-taupe font-mono">
                        {item.approximateBudget}
                      </div>
                    </td>

                    {/* Location */}
                    <td className="py-4 px-4 text-espresso/80">
                      {item.propertyLocation}
                    </td>

                    {/* Date */}
                    <td className="py-4 px-4 text-taupe-dark font-mono text-[11px]">
                      {new Date(item.created_at).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>

                    {/* Status */}
                    <td className="py-4 px-4" onClick={(e) => e.stopPropagation()}>
                      <select
                        value={item.status}
                        onChange={(e) =>
                          handleStatusChange(item.id, e.target.value as EnquiryStatus)
                        }
                        className={`text-[10px] tracking-wide uppercase px-2 py-1 border cursor-pointer focus:outline-none ${getStatusBadge(
                          item.status
                        )}`}
                      >
                        {ALL_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="inline-flex items-center space-x-1.5">
                        {(() => {
                          const waHref = buildWhatsAppUrl(
                            item.phone,
                            `Hello ${item.fullName}, thank you for contacting KK Interiors & Designs regarding your ${item.projectType} project in ${item.propertyLocation}.`
                          );
                          if (!waHref) return null;
                          return (
                            <a
                              href={waHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={`WhatsApp ${item.fullName}`}
                              className="p-1.5 border border-emerald-700/30 text-emerald-800 hover:bg-emerald-800 hover:text-white transition-colors"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                            </a>
                          );
                        })()}
                        <a
                          href={`tel:${item.phone.replace(/\s+/g, '')}`}
                          title={`Call ${item.fullName}`}
                          className="p-1.5 border border-espresso/15 text-espresso hover:bg-espresso hover:text-white transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={`mailto:${item.email}?subject=Regarding Your Design Inquiry - KK Interiors & Designs`}
                          title={`Email ${item.fullName}`}
                          className="p-1.5 border border-espresso/15 text-espresso hover:bg-espresso hover:text-white transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => handleOpenDetailModal(item)}
                          className="px-3 py-1 bg-espresso text-ivory hover:bg-espresso-light text-[11px] uppercase tracking-wider font-sans"
                        >
                          Review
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

      {/* =====================================================================
          ENQUIRY DETAIL MODAL
      ====================================================================== */}
      {activeModalEnquiry && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FAF8F5] border border-espresso/20 max-w-2xl w-full shadow-2xl p-6 sm:p-8 relative my-8 animate-fadeIn">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-espresso/15 pb-4 mb-6">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-[10px] font-mono tracking-widest text-taupe-dark uppercase">
                    ID: {activeModalEnquiry.id}
                  </span>
                  <span className="text-taupe">•</span>
                  <span className="text-[10px] text-taupe font-mono">
                    Received {new Date(activeModalEnquiry.created_at).toLocaleString('en-IN')}
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl text-espresso font-light">
                  {activeModalEnquiry.fullName}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setActiveModalEnquiry(null)}
                className="p-1 text-taupe hover:text-espresso"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Contact Bar */}
            <div className="bg-white border border-espresso/15 p-4 mb-6 flex flex-wrap items-center justify-between gap-3 text-xs font-sans">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`tel:${activeModalEnquiry.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center space-x-1.5 text-espresso hover:text-brass font-medium"
                >
                  <Phone className="w-3.5 h-3.5 text-brass" />
                  <span>{activeModalEnquiry.phone}</span>
                </a>

                <a
                  href={`mailto:${activeModalEnquiry.email}?subject=Regarding Your Design Inquiry - KK Interiors & Designs`}
                  className="inline-flex items-center space-x-1.5 text-espresso hover:text-brass"
                >
                  <Mail className="w-3.5 h-3.5 text-brass" />
                  <span>{activeModalEnquiry.email}</span>
                </a>

                {(() => {
                  const waHref = buildWhatsAppUrl(
                    activeModalEnquiry.phone,
                    `Hello ${activeModalEnquiry.fullName}, thank you for contacting KK Interiors & Designs regarding your ${activeModalEnquiry.projectType} project in ${activeModalEnquiry.propertyLocation}.`
                  );
                  if (!waHref) return null;
                  return (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-emerald-800 text-white hover:bg-emerald-900 text-[11px] uppercase tracking-wider font-sans transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Open WhatsApp</span>
                    </a>
                  );
                })()}
              </div>

              {/* Status Selector */}
              <div className="flex items-center space-x-2">
                <span className="text-taupe-dark text-[11px] uppercase">Status:</span>
                <select
                  value={activeModalEnquiry.status}
                  onChange={(e) =>
                    handleStatusChange(activeModalEnquiry.id, e.target.value as EnquiryStatus)
                  }
                  className={`text-xs px-2.5 py-1 border font-medium focus:outline-none cursor-pointer ${getStatusBadge(
                    activeModalEnquiry.status
                  )}`}
                >
                  {ALL_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Scope Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-xs font-sans bg-[#EAE2D5]/30 p-4 border border-espresso/10">
              <div>
                <span className="text-taupe-dark uppercase text-[10px] tracking-wider block mb-0.5">
                  Project Type
                </span>
                <span className="font-medium text-espresso">{activeModalEnquiry.projectType}</span>
              </div>

              <div>
                <span className="text-taupe-dark uppercase text-[10px] tracking-wider block mb-0.5">
                  Property Location
                </span>
                <span className="font-medium text-espresso flex items-center space-x-1">
                  <MapPin className="w-3 h-3 text-brass" />
                  <span>{activeModalEnquiry.propertyLocation}</span>
                </span>
              </div>

              <div>
                <span className="text-taupe-dark uppercase text-[10px] tracking-wider block mb-0.5">
                  Approximate Budget
                </span>
                <span className="font-medium text-espresso">
                  {activeModalEnquiry.approximateBudget}
                </span>
              </div>

              <div>
                <span className="text-taupe-dark uppercase text-[10px] tracking-wider block mb-0.5">
                  Expected Timeline
                </span>
                <span className="font-medium text-espresso flex items-center space-x-1">
                  <Clock className="w-3 h-3 text-brass" />
                  <span>{activeModalEnquiry.projectTimeline}</span>
                </span>
              </div>
            </div>

            {/* Complete Message */}
            <div className="mb-6">
              <h4 className="text-xs font-sans uppercase tracking-ultra text-taupe-dark mb-2">
                Customer Message &amp; Spatial Vision
              </h4>
              <div className="bg-white border border-espresso/15 p-4 text-sm text-espresso font-sans leading-relaxed whitespace-pre-wrap">
                {activeModalEnquiry.message}
              </div>
            </div>

            {/* Private Studio Notes */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-sans uppercase tracking-ultra text-taupe-dark flex items-center space-x-1.5">
                  <span>Private Studio Notes</span>
                  <span className="text-[10px] text-taupe font-normal lowercase">
                    (Visible only to you)
                  </span>
                </h4>
                {notesSavedNotice && (
                  <span className="text-[11px] text-emerald-700 font-sans flex items-center space-x-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>Notes Saved</span>
                  </span>
                )}
              </div>

              <textarea
                rows={3}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                placeholder="Add private consultation notes, follow-up dates, or client preferences here..."
                className="w-full p-3 bg-white border border-espresso/20 text-xs font-sans text-espresso focus:outline-none focus:border-espresso placeholder-taupe/50"
              />

              <div className="mt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleSaveNotes}
                  disabled={isSavingNotes}
                  className="inline-flex items-center space-x-1.5 px-4 py-1.5 bg-espresso text-ivory hover:bg-espresso-light text-xs font-sans uppercase tracking-wider"
                >
                  <Save className="w-3 h-3 text-brass" />
                  <span>{isSavingNotes ? 'Saving...' : 'Save Notes'}</span>
                </button>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="border-t border-espresso/15 pt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setEnquiryToDelete(activeModalEnquiry)}
                className="inline-flex items-center space-x-1 text-xs text-red-700 hover:text-red-900 font-sans uppercase tracking-wider"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Enquiry</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveModalEnquiry(null)}
                className="px-6 py-2 border border-espresso/20 text-espresso hover:border-espresso text-xs font-sans uppercase tracking-ultra"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          CONFIRM DELETE DIALOG
      ====================================================================== */}
      {enquiryToDelete && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-white border border-espresso/20 p-6 sm:p-8 max-w-md w-full shadow-2xl">
            <div className="w-10 h-10 bg-red-100 text-red-700 flex items-center justify-center mb-4">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>

            <h3 className="font-serif text-xl text-espresso mb-2">Delete Customer Enquiry?</h3>
            <p className="text-xs text-espresso/70 font-sans leading-relaxed mb-6">
              Are you sure you want to delete the enquiry from{' '}
              <strong>{enquiryToDelete.fullName}</strong>? This action cannot be undone.
            </p>

            <div className="flex space-x-3">
              <button
                type="button"
                onClick={confirmDelete}
                className="flex-1 py-2.5 bg-red-700 hover:bg-red-800 text-white text-xs font-sans uppercase tracking-ultra"
              >
                Confirm Delete
              </button>
              <button
                type="button"
                onClick={() => setEnquiryToDelete(null)}
                className="px-5 py-2.5 border border-espresso/20 text-espresso text-xs font-sans uppercase tracking-ultra"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
