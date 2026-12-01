import React, { useState, useEffect } from 'react';
import type { Project } from '../types';
import { uploadProjectPhotograph } from '../services/projectsService';
import { uploadStudioAsset } from '../services/mediaUploadHelper';
import {
  Plus,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  Upload,
  ArrowUp,
  ArrowDown,
  X,
  Check,
  AlertTriangle,
  Search,
  Image as ImageIcon,
  MapPin,
  RefreshCw,
} from 'lucide-react';

interface AdminProjectsProps {
  projects: Project[];
  initialOpenNew?: boolean;
  onClearOpenNew?: () => void;
  onSaveProject: (project: Omit<Project, 'id' | 'slug'> & { id?: string; slug?: string }) => Promise<void>;
  onTogglePublish: (id: string, isPublished: boolean) => Promise<void>;
  onDeleteProject: (id: string) => Promise<void>;
  onReorder: (projects: Project[]) => Promise<void>;
  onSyncVerifiedArchive?: () => Promise<{
    success: boolean;
    beforeCount: number;
    afterCount: number;
    syncedCount: number;
    error?: string;
  }>;
}

const CATEGORIES: Project['category'][] = [
  'Residential',
  'Living & Dining',
  'Penthouse',
  'Commercial',
  'Bespoke',
];

export const AdminProjects: React.FC<AdminProjectsProps> = ({
  projects,
  initialOpenNew = false,
  onClearOpenNew,
  onSaveProject,
  onTogglePublish,
  onDeleteProject,
  onReorder,
  onSyncVerifiedArchive,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
  const [actionError, setActionError] = useState('');
  const [syncMessage, setSyncMessage] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);

  // Form State (Clean starting state with NO hardcoded test defaults)
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Project['category']>('Residential');
  const [location, setLocation] = useState('');
  const [year, setYear] = useState('');
  const [completionDate, setCompletionDate] = useState('');
  const [area, setArea] = useState('');
  const [tagline, setTagline] = useState('');
  const [shortOverview, setShortOverview] = useState('');
  const [description, setDescription] = useState('');
  const [concept, setConcept] = useState('');
  const [materialsInput, setMaterialsInput] = useState('');
  const [keyFeaturesInput, setKeyFeaturesInput] = useState('');
  const [heroImage, setHeroImage] = useState('');
  const [beforeImage, setBeforeImage] = useState('');
  const [afterImage, setAfterImage] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [galleryImages, setGalleryImages] = useState<{ url: string; caption: string }[]>([]);
  const [isGalleryUploading, setIsGalleryUploading] = useState(false);
  const [galleryUrlInput, setGalleryUrlInput] = useState('');
  const [isPublished, setIsPublished] = useState(false);
  const [featured, setFeatured] = useState(false);

  // Upload States
  const [isUploadingHero, setIsUploadingHero] = useState(false);
  const [heroUploadPercent, setHeroUploadPercent] = useState(0);
  const [heroUploadNote, setHeroUploadNote] = useState('');
  const [uploadError, setUploadError] = useState('');

  const resetFormFields = () => {
    setTitle('');
    setCategory('Residential');
    setLocation('');
    setYear('');
    setCompletionDate('');
    setArea('');
    setTagline('');
    setShortOverview('');
    setDescription('');
    setConcept('');
    setMaterialsInput('');
    setKeyFeaturesInput('');
    setHeroImage('');
    setBeforeImage('');
    setAfterImage('');
    setVideoUrl('');
    setGalleryImages([]);
    setGalleryUrlInput('');
    setIsPublished(false);
    setFeatured(false);
    setUploadError('');
    setHeroUploadNote('');
  };

  useEffect(() => {
    if (initialOpenNew) {
      setEditingProject(null);
      resetFormFields();
      setIsCreatingNew(true);
      onClearOpenNew?.();
    }
  }, [initialOpenNew, onClearOpenNew]);

  const filteredProjects = projects.filter((p) => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const handleOpenAddModal = () => {
    setEditingProject(null);
    resetFormFields();
    setIsCreatingNew(true);
  };

  const handleOpenEditModal = (proj: Project) => {
    setEditingProject(proj);
    setTitle(proj.title || '');
    setCategory(proj.category || 'Residential');
    setLocation(proj.location || '');
    setYear(proj.year || '');
    setCompletionDate(proj.completionDate || '');
    setArea(proj.area || '');
    setTagline(proj.tagline || '');
    setShortOverview(proj.shortOverview || '');
    setDescription(proj.description || '');
    setConcept(proj.concept || '');
    setMaterialsInput((proj.materials || []).join(', '));
    setKeyFeaturesInput((proj.keyFeatures || []).join('\n'));
    setHeroImage(proj.heroImage || '');
    setBeforeImage(proj.beforeImage || '');
    setAfterImage(proj.afterImage || '');
    setVideoUrl(proj.videoUrl || '');
    setGalleryImages(proj.galleryImages || []);
    setGalleryUrlInput('');
    setIsPublished(proj.is_published === true);
    setFeatured(proj.featured ?? false);
    setUploadError('');
    setHeroUploadNote('');
    setIsCreatingNew(true);
  };

  const handleHeroFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingHero(true);
    setHeroUploadPercent(15);
    setUploadError('');
    setHeroUploadNote('');

    try {
      const res = await uploadProjectPhotograph(file, (pct: number) => setHeroUploadPercent(pct));
      if (res.success && res.url) {
        setHeroImage(res.url);
        if (res.error) {
          setHeroUploadNote(res.error);
        }
      } else {
        setUploadError(res.error || 'Failed to upload photo.');
      }
    } catch (err: any) {
      setUploadError(err.message || 'Error uploading file.');
    } finally {
      setIsUploadingHero(false);
      e.target.value = '';
    }
  };

  const handleGalleryFilesChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setIsGalleryUploading(true);
    setUploadError('');

    const uploadedItems: { url: string; caption: string }[] = [];
    for (const file of files) {
      const res = await uploadProjectPhotograph(file);
      if (res.success && res.url) {
        uploadedItems.push({ url: res.url, caption: '' });
      } else if (res.error) {
        setUploadError(res.error);
      }
    }

    if (uploadedItems.length > 0) {
      setGalleryImages((prev) => [...prev, ...uploadedItems]);
    }
    setIsGalleryUploading(false);
    e.target.value = '';
  };

  const handleAddGalleryUrl = () => {
    const trimmed = galleryUrlInput.trim();
    if (!trimmed) return;
    setGalleryImages((prev) => [...prev, { url: trimmed, caption: '' }]);
    setGalleryUrlInput('');
  };

  const handleMoveGalleryImage = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= galleryImages.length) return;

    setGalleryImages((prev) => {
      const updated = [...prev];
      const temp = updated[index];
      updated[index] = updated[targetIndex];
      updated[targetIndex] = temp;
      return updated;
    });
  };

  const handleRemoveGalleryImage = (index: number) => {
    setGalleryImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleBeforeAfterUpload = async (
    target: 'before' | 'after' | 'video',
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    const kind = target === 'video' ? 'video' : 'image';
    const folder = target === 'video' ? 'videos' : 'projects';
    const res = await uploadStudioAsset(file, folder, kind);
    if (res.success && res.url) {
      if (target === 'before') setBeforeImage(res.url);
      if (target === 'after') setAfterImage(res.url);
      if (target === 'video') setVideoUrl(res.url);
    } else if (res.error) {
      setUploadError(res.error);
    }
    e.target.value = '';
  };

  const handleSaveForm = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      alert('Please provide a project title.');
      return;
    }

    if (!description.trim()) {
      alert('Please provide a detailed description for the project.');
      return;
    }

    if (!heroImage.trim()) {
      alert('Please upload or provide a hero photograph URL for the project.');
      return;
    }

    const materialsArray = materialsInput
      .split(',')
      .map((m) => m.trim())
      .filter(Boolean);

    const keyFeaturesArray = keyFeaturesInput
      .split('\n')
      .map((k) => k.trim())
      .filter(Boolean);

    setActionError('');
    setUploadError('');

    try {
      await onSaveProject({
        id: editingProject?.id,
        slug: editingProject?.slug,
        title: title.trim(),
        category,
        location: location.trim(),
        year: year.trim(),
        completionDate: completionDate.trim(),
        area: area.trim(),
        tagline: tagline.trim(),
        shortOverview: shortOverview.trim(),
        description: description.trim(),
        concept: concept.trim(),
        materials: materialsArray,
        keyFeatures: keyFeaturesArray,
        heroImage: heroImage.trim(),
        beforeImage: beforeImage.trim(),
        afterImage: afterImage.trim(),
        videoUrl: videoUrl.trim(),
        galleryImages,
        featured,
        is_published: isPublished,
        isArchivalRecord: editingProject?.isArchivalRecord,
        missingInformationNote: editingProject?.missingInformationNote,
      });

      setIsCreatingNew(false);
      setEditingProject(null);
    } catch (err: any) {
      setUploadError(err?.message || 'Could not save project to Supabase.');
    }
  };

  const handleSyncArchive = async () => {
    if (!onSyncVerifiedArchive) return;
    setIsSyncing(true);
    setActionError('');
    setSyncMessage('');
    try {
      const res = await onSyncVerifiedArchive();
      if (!res.success) {
        setActionError(res.error || 'Could not synchronize verified PDF archive to Supabase.');
      } else {
        setSyncMessage(
          `Supabase Archive Synced: ${res.syncedCount} verified PDF projects synchronized (before: ${res.beforeCount}, after: ${res.afterCount}).`
        );
      }
    } catch (err: any) {
      setActionError(err?.message || 'Unexpected error synchronizing Supabase archive.');
    } finally {
      setIsSyncing(false);
    }
  };

  const handleMoveUp = async (index: number) => {
    if (index === 0) return;
    const reordered = [...projects];
    const temp = reordered[index];
    reordered[index] = reordered[index - 1];
    reordered[index - 1] = temp;
    const updated = reordered.map((p, idx) => ({ ...p, display_order: idx + 1 }));
    await onReorder(updated);
  };

  const handleMoveDown = async (index: number) => {
    if (index === projects.length - 1) return;
    const reordered = [...projects];
    const temp = reordered[index];
    reordered[index] = reordered[index + 1];
    reordered[index + 1] = temp;
    const updated = reordered.map((p, idx) => ({ ...p, display_order: idx + 1 }));
    await onReorder(updated);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl text-walnut-dark font-normal">
            Portfolio Projects
          </h1>
          <p className="text-xs font-sans text-walnut/70 mt-1">
            Publish, edit, and organize architectural dossiers displayed in your public portfolio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {onSyncVerifiedArchive && (
            <button
              type="button"
              onClick={handleSyncArchive}
              disabled={isSyncing}
              className="inline-flex items-center space-x-2 px-4 py-2.5 bg-white border border-taupe text-walnut hover:border-walnut text-xs font-sans tracking-wider transition-colors rounded-xs shadow-xs disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-brass ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Syncing Supabase...' : 'Sync PDF Archive (13 Works)'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleOpenAddModal}
            className="inline-flex items-center space-x-2 px-5 py-2.5 bg-walnut text-ivory-light hover:bg-walnut-dark text-xs font-sans tracking-wider transition-colors rounded-xs shadow-xs"
          >
            <Plus className="w-3.5 h-3.5 text-olive-light" />
            <span>New Project</span>
          </button>
        </div>
      </div>

      {actionError && (
        <div className="p-3.5 bg-red-50 border border-red-200 text-red-900 text-xs font-sans flex items-center justify-between gap-3 rounded-xs">
          <span>{actionError}</span>
          <button type="button" onClick={() => setActionError('')} className="text-red-700 underline">
            Dismiss
          </button>
        </div>
      )}

      {syncMessage && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-sans flex items-center justify-between gap-3 rounded-xs">
          <span>{syncMessage}</span>
          <button type="button" onClick={() => setSyncMessage('')} className="text-emerald-700 underline">
            Dismiss
          </button>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-[#FAF8F5] border border-taupe p-4 sm:p-5 rounded-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {['All', ...CATEGORIES].map((cat) => {
              const count =
                cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length;
              const isActive = selectedCategory === cat;

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-sans tracking-wide transition-all border rounded-xs ${
                    isActive
                      ? 'bg-walnut text-ivory-light border-walnut font-medium'
                      : 'bg-white text-walnut/70 border-taupe hover:border-walnut/40'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`ml-1 text-[10px] ${isActive ? 'text-olive-light' : 'text-taupe-dark'}`}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative min-w-[260px]">
            <Search className="w-4 h-4 text-taupe-dark absolute left-3 top-2.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, location..."
              className="w-full pl-9 pr-8 py-2 bg-white border border-taupe text-xs font-sans text-walnut placeholder-taupe-dark/60 focus:outline-none focus:border-olive rounded-xs"
            />
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="bg-[#FAF8F5] border border-dashed border-taupe p-12 text-center rounded-xs space-y-3">
          <ImageIcon className="w-8 h-8 text-taupe-dark mx-auto stroke-[1.25]" />
          <h3 className="font-serif text-lg text-walnut-dark">No projects found</h3>
          <p className="text-xs font-sans text-walnut/60 max-w-sm mx-auto">
            {searchQuery
              ? 'Try modifying your search or filter criteria.'
              : 'Add your first architectural project to populate your studio portfolio.'}
          </p>
          <button
            type="button"
            onClick={handleOpenAddModal}
            className="inline-flex items-center space-x-1.5 px-4 py-2 bg-walnut text-ivory-light text-xs font-sans rounded-xs hover:bg-walnut-dark transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Project</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => {
            const isPub = project.is_published === true;

            return (
              <div
                key={project.id}
                className={`bg-white border transition-all duration-200 rounded-xs flex flex-col justify-between group ${
                  isPub ? 'border-taupe hover:border-olive' : 'border-taupe/60 opacity-80 bg-[#FDFBF7]'
                }`}
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-walnut-dark rounded-t-xs">
                    {project.heroImage ? (
                      <img
                        src={project.heroImage}
                        alt={project.title}
                        className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-ivory-dark text-xs">
                        No photograph attached
                      </div>
                    )}

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="px-2 py-0.5 bg-walnut-dark/85 backdrop-blur-xs text-ivory-light text-[10px] font-sans tracking-wide rounded-xs">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="px-2 py-0.5 bg-olive text-white text-[10px] font-sans font-medium tracking-wide rounded-xs">
                          Featured
                        </span>
                      )}
                      {project.isArchivalRecord && (
                        <span className="px-2 py-0.5 bg-[#72563F] text-[#F5F1E9] text-[10px] font-sans font-medium tracking-wide rounded-xs">
                          Archival Profile
                        </span>
                      )}
                    </div>

                    {/* Publish Status Toggle */}
                    <div className="absolute top-3 right-3">
                      <button
                        type="button"
                        onClick={async () => {
                          setActionError('');
                          try {
                            await onTogglePublish(project.id, !isPub);
                          } catch (err: any) {
                            setActionError(err?.message || 'Could not update publish status.');
                          }
                        }}
                        title={isPub ? 'Click to set as draft (hide from website)' : 'Click to publish on website'}
                        className={`inline-flex items-center space-x-1 px-2.5 py-1 text-[10px] font-sans tracking-wide transition-colors rounded-xs shadow-xs ${
                          isPub
                            ? 'bg-olive text-white hover:bg-olive-dark'
                            : 'bg-walnut/80 text-ivory-light hover:bg-walnut'
                        }`}
                      >
                        {isPub ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        <span>{isPub ? 'Published' : 'Draft'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <div className="text-[11px] font-sans text-taupe-dark mb-1">
                      {[project.location, project.year, project.area].filter(Boolean).join(' • ') || 'Draft Entry'}
                    </div>
                    <h3 className="font-serif text-xl text-walnut-dark font-normal line-clamp-1 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-xs font-sans text-walnut/70 line-clamp-2 leading-relaxed">
                      {project.shortOverview || project.description || 'No description provided.'}
                    </p>
                  </div>
                </div>

                {/* Bottom Card Controls */}
                <div className="p-3.5 bg-[#FAF8F5] border-t border-taupe flex items-center justify-between text-xs font-sans rounded-b-xs">
                  <div className="flex items-center space-x-1">
                    <button
                      type="button"
                      onClick={() => handleMoveUp(idx)}
                      disabled={idx === 0}
                      title="Move up in order"
                      className="p-1 text-walnut/60 hover:text-walnut disabled:opacity-20 border border-taupe rounded-xs"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveDown(idx)}
                      disabled={idx === projects.length - 1}
                      title="Move down in order"
                      className="p-1 text-walnut/60 hover:text-walnut disabled:opacity-20 border border-taupe rounded-xs"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => handleOpenEditModal(project)}
                      className="inline-flex items-center space-x-1 px-3 py-1 bg-white border border-taupe text-walnut hover:border-walnut text-[11px] tracking-wide rounded-xs"
                    >
                      <Edit2 className="w-3 h-3" />
                      <span>Edit</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setProjectToDelete(project)}
                      className="p-1.5 text-red-700 hover:text-red-900 border border-red-200 hover:border-red-400 rounded-xs"
                      title="Delete Project"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* =====================================================================
          ADD / EDIT PROJECT MODAL — NATURAL STUDIO FORM
      ====================================================================== */}
      {isCreatingNew && (
        <div className="fixed inset-0 z-50 bg-charcoal-dark/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
          <div className="bg-[#FAF8F5] border border-taupe max-w-3xl w-full shadow-xl rounded-xs p-6 sm:p-8 relative my-8 animate-fadeIn max-h-[92vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-taupe pb-4 mb-6">
              <div>
                <span className="text-[11px] font-sans tracking-wide text-olive-dark font-medium">
                  {editingProject ? 'Studio Portfolio Administration' : 'New Studio Project Dossier'}
                </span>
                <h2 className="font-serif text-2xl text-walnut-dark font-normal mt-0.5">
                  {editingProject ? `Edit Dossier: ${editingProject.title}` : 'Add New Portfolio Project'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCreatingNew(false)}
                className="p-1.5 text-walnut/60 hover:text-walnut border border-taupe rounded-xs hover:bg-white transition-colors"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveForm} className="space-y-7">
              {/* SECTION 1: Project Information */}
              <div className="bg-white border border-taupe p-5 sm:p-6 rounded-xs space-y-4">
                <div className="flex items-center space-x-2 border-b border-taupe-light pb-2.5">
                  <span className="text-[11px] font-mono font-medium text-olive-dark">01</span>
                  <h3 className="font-serif text-lg text-walnut-dark">Project Information</h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-sans text-walnut font-medium mb-1.5">
                      Project Title <span className="text-olive">*</span>
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. The Glasshouse Villa"
                      required
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-taupe text-sm text-walnut-dark font-sans rounded-xs focus:outline-none focus:border-olive focus:bg-white transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div>
                      <label className="block text-xs font-sans text-walnut mb-1">
                        Completion Year
                      </label>
                      <input
                        type="text"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        placeholder="e.g. 2024"
                        className="w-full px-3 py-2 bg-[#FAF8F5] border border-taupe text-xs font-sans text-walnut rounded-xs focus:outline-none focus:border-olive focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-sans text-walnut mb-1">
                        Spatial Area
                      </label>
                      <input
                        type="text"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        placeholder="e.g. 5,200 sq.ft"
                        className="w-full px-3 py-2 bg-[#FAF8F5] border border-taupe text-xs font-sans text-walnut rounded-xs focus:outline-none focus:border-olive focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-sans text-walnut mb-1">
                        Completion Date
                      </label>
                      <input
                        type="text"
                        value={completionDate}
                        onChange={(e) => setCompletionDate(e.target.value)}
                        placeholder="e.g. March 2025"
                        className="w-full px-3 py-2 bg-[#FAF8F5] border border-taupe text-xs font-sans text-walnut rounded-xs focus:outline-none focus:border-olive focus:bg-white"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 2: Location and Category */}
              <div className="bg-white border border-taupe p-5 sm:p-6 rounded-xs space-y-4">
                <div className="flex items-center space-x-2 border-b border-taupe-light pb-2.5">
                  <span className="text-[11px] font-mono font-medium text-olive-dark">02</span>
                  <h3 className="font-serif text-lg text-walnut-dark">Location &amp; Architectural Category</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-sans text-walnut font-medium mb-1.5">
                      Property Location
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-taupe-dark absolute left-3 top-2.5 pointer-events-none" />
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g. Worli, Mumbai"
                        className="w-full pl-9 pr-3.5 py-2 bg-[#FAF8F5] border border-taupe text-xs font-sans text-walnut rounded-xs focus:outline-none focus:border-olive focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-sans text-walnut font-medium mb-1.5">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as Project['category'])}
                      className="w-full px-3 py-2 bg-[#FAF8F5] border border-taupe text-xs font-sans text-walnut rounded-xs focus:outline-none focus:border-olive focus:bg-white"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* SECTION 3: Project Photographs */}
              <div className="bg-white border border-taupe p-5 sm:p-6 rounded-xs space-y-5">
                <div className="flex items-center space-x-2 border-b border-taupe-light pb-2.5">
                  <span className="text-[11px] font-mono font-medium text-olive-dark">03</span>
                  <h3 className="font-serif text-lg text-walnut-dark">Project Photographs</h3>
                </div>

                {/* Primary Hero Photograph */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-sans text-walnut font-medium">
                      Primary Hero Photograph <span className="text-olive">*</span>
                    </label>
                    <span className="text-[11px] font-sans text-taupe-dark">
                      Main image displayed on the portfolio card and dossier cover
                    </span>
                  </div>

                  {/* Upload Box */}
                  <div className="border border-dashed border-taupe p-5 bg-[#FAF8F5] text-center hover:border-olive transition-colors rounded-xs">
                    <input
                      type="file"
                      id="hero-photo-input"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      onChange={handleHeroFileChange}
                      className="hidden"
                    />
                    <label
                      htmlFor="hero-photo-input"
                      className="cursor-pointer inline-flex flex-col items-center justify-center space-y-1.5"
                    >
                      <Upload className="w-5 h-5 text-olive" />
                      <span className="text-xs font-sans text-walnut font-medium">
                        Upload Hero Photograph
                      </span>
                      <span className="text-[11px] text-taupe-dark font-sans">
                        PNG, JPG, WebP, or AVIF up to 10MB (stored in Supabase Storage)
                      </span>
                    </label>

                    {isUploadingHero && (
                      <div className="mt-3 max-w-xs mx-auto">
                        <div className="w-full bg-taupe-light h-1.5 rounded-full overflow-hidden">
                          <div
                            className="bg-olive h-full transition-all duration-200"
                            style={{ width: `${heroUploadPercent}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-walnut/70 mt-1 block font-sans">
                          Uploading... {heroUploadPercent}%
                        </span>
                      </div>
                    )}

                    {heroUploadNote && (
                      <p className="mt-2 text-[11px] text-olive-dark font-sans">{heroUploadNote}</p>
                    )}

                    {uploadError && (
                      <p className="mt-2 text-xs text-red-600 font-sans">{uploadError}</p>
                    )}
                  </div>

                  {/* Or Direct URL */}
                  <div className="flex items-center space-x-2">
                    <span className="text-[11px] text-taupe-dark font-sans shrink-0">or Image URL:</span>
                    <input
                      type="text"
                      value={heroImage}
                      onChange={(e) => setHeroImage(e.target.value)}
                      placeholder="https://..."
                      className="flex-1 px-3 py-1.5 bg-[#FAF8F5] border border-taupe text-xs font-sans text-walnut rounded-xs focus:outline-none focus:border-olive focus:bg-white"
                    />
                  </div>

                  {/* Hero Preview Thumbnail with Replace and Remove Actions */}
                  {heroImage && (
                    <div className="flex items-center justify-between p-3 bg-[#FAF8F5] border border-taupe rounded-xs">
                      <div className="flex items-center space-x-3.5">
                        <img
                          src={heroImage}
                          alt="Hero Preview"
                          className="w-28 h-20 object-cover rounded-xs border border-taupe shrink-0 shadow-xs"
                        />
                        <div className="space-y-1">
                          <span className="text-xs text-walnut font-sans font-medium flex items-center space-x-1">
                            <Check className="w-3.5 h-3.5 text-olive" />
                            <span>Hero photograph ready</span>
                          </span>
                          <p className="text-[11px] text-taupe-dark font-sans break-all line-clamp-1 max-w-sm">
                            {heroImage.startsWith('data:') ? 'Local preview file' : heroImage}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <label
                          htmlFor="hero-photo-input"
                          className="cursor-pointer px-3 py-1.5 text-xs font-sans border border-taupe text-walnut bg-white hover:border-walnut rounded-xs transition-colors"
                        >
                          Change
                        </label>
                        <button
                          type="button"
                          onClick={() => setHeroImage('')}
                          className="px-3 py-1.5 text-xs font-sans text-red-700 hover:text-red-900 border border-red-200 hover:border-red-300 rounded-xs bg-white transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Multi-Photo Project Gallery */}
                <div className="space-y-3 pt-3 border-t border-taupe-light">
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="block text-xs font-sans text-walnut font-medium">
                        Gallery Photographs ({galleryImages.length})
                      </label>
                      <p className="text-[11px] text-taupe-dark font-sans mt-0.5">
                        Additional room angles, joinery details, and architectural vignettes.
                      </p>
                    </div>

                    <label
                      htmlFor="project-gallery-input"
                      className="cursor-pointer inline-flex items-center space-x-1.5 px-3 py-1.5 bg-walnut text-ivory-light hover:bg-walnut-dark text-xs font-sans rounded-xs transition-colors"
                    >
                      <Upload className="w-3.5 h-3.5 text-olive-light" />
                      <span>{isGalleryUploading ? 'Uploading...' : 'Upload Photos'}</span>
                    </label>
                    <input
                      type="file"
                      id="project-gallery-input"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      multiple
                      onChange={handleGalleryFilesChange}
                      className="hidden"
                    />
                  </div>

                  {/* Add by URL */}
                  <div className="flex items-center space-x-2">
                    <input
                      type="url"
                      value={galleryUrlInput}
                      onChange={(e) => setGalleryUrlInput(e.target.value)}
                      placeholder="Add photo by URL..."
                      className="flex-1 px-3 py-1.5 bg-[#FAF8F5] border border-taupe text-xs font-sans text-walnut rounded-xs focus:outline-none focus:border-olive focus:bg-white"
                    />
                    <button
                      type="button"
                      onClick={handleAddGalleryUrl}
                      className="px-3 py-1.5 border border-taupe text-xs font-sans text-walnut hover:border-walnut rounded-xs bg-white transition-colors"
                    >
                      Add Photo
                    </button>
                  </div>

                  {/* Gallery Items with Reorder & Remove */}
                  {galleryImages.length > 0 && (
                    <div className="space-y-2 pt-2">
                      {galleryImages.map((img, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-3 p-2.5 bg-[#FAF8F5] border border-taupe rounded-xs"
                        >
                          <div className="flex items-center space-x-3 flex-1 min-w-0">
                            <img
                              src={img.url}
                              alt={img.caption || `Gallery photo ${idx + 1}`}
                              className="w-16 h-12 object-cover rounded-xs border border-taupe shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <input
                                type="text"
                                value={img.caption}
                                onChange={(e) =>
                                  setGalleryImages((prev) =>
                                    prev.map((g, i) => (i === idx ? { ...g, caption: e.target.value } : g))
                                  )
                                }
                                placeholder="Caption (e.g. Master Bedroom Joinery, Honed Hearth)..."
                                className="w-full px-2.5 py-1 bg-white border border-taupe text-xs font-sans text-walnut rounded-xs focus:outline-none focus:border-olive"
                              />
                            </div>
                          </div>

                          <div className="flex items-center space-x-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleMoveGalleryImage(idx, 'up')}
                              disabled={idx === 0}
                              title="Move photo earlier in order"
                              className="p-1 text-walnut/60 hover:text-walnut disabled:opacity-20 border border-taupe rounded-xs bg-white"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMoveGalleryImage(idx, 'down')}
                              disabled={idx === galleryImages.length - 1}
                              title="Move photo later in order"
                              className="p-1 text-walnut/60 hover:text-walnut disabled:opacity-20 border border-taupe rounded-xs bg-white"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemoveGalleryImage(idx)}
                              title="Remove photo"
                              className="p-1 text-red-600 hover:text-red-800 border border-red-200 rounded-xs bg-white ml-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Before / After & Video (Optional) */}
                <div className="pt-3 border-t border-taupe-light space-y-3">
                  <span className="block text-xs font-sans text-walnut font-medium">
                    Before / After &amp; Walkthrough Video (Optional)
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-sans text-taupe-dark mb-1">
                        Before Photograph URL
                      </label>
                      <div className="flex items-center space-x-1.5">
                        <input
                          type="file"
                          id="proj-before-input"
                          accept="image/*"
                          onChange={(e) => handleBeforeAfterUpload('before', e)}
                          className="hidden"
                        />
                        <label
                          htmlFor="proj-before-input"
                          className="cursor-pointer px-2.5 py-1.5 bg-[#FAF8F5] border border-taupe text-[11px] font-sans text-walnut rounded-xs shrink-0 hover:bg-white"
                        >
                          Upload
                        </label>
                        <input
                          type="text"
                          value={beforeImage}
                          onChange={(e) => setBeforeImage(e.target.value)}
                          placeholder="Before image URL..."
                          className="flex-1 px-2.5 py-1.5 bg-[#FAF8F5] border border-taupe text-xs rounded-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-sans text-taupe-dark mb-1">
                        After Photograph URL
                      </label>
                      <div className="flex items-center space-x-1.5">
                        <input
                          type="file"
                          id="proj-after-input"
                          accept="image/*"
                          onChange={(e) => handleBeforeAfterUpload('after', e)}
                          className="hidden"
                        />
                        <label
                          htmlFor="proj-after-input"
                          className="cursor-pointer px-2.5 py-1.5 bg-[#FAF8F5] border border-taupe text-[11px] font-sans text-walnut rounded-xs shrink-0 hover:bg-white"
                        >
                          Upload
                        </label>
                        <input
                          type="text"
                          value={afterImage}
                          onChange={(e) => setAfterImage(e.target.value)}
                          placeholder="After image URL..."
                          className="flex-1 px-2.5 py-1.5 bg-[#FAF8F5] border border-taupe text-xs rounded-xs"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-sans text-taupe-dark mb-1">
                      Project Video URL (MP4, YouTube, or Vimeo)
                    </label>
                    <input
                      type="text"
                      value={videoUrl}
                      onChange={(e) => setVideoUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full px-2.5 py-1.5 bg-[#FAF8F5] border border-taupe text-xs rounded-xs"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 4: Short Overview */}
              <div className="bg-white border border-taupe p-5 sm:p-6 rounded-xs space-y-3">
                <div className="flex items-center space-x-2 border-b border-taupe-light pb-2.5">
                  <span className="text-[11px] font-mono font-medium text-olive-dark">04</span>
                  <h3 className="font-serif text-lg text-walnut-dark">Short Overview</h3>
                </div>

                <div>
                  <label className="block text-xs font-sans text-walnut mb-1.5">
                    Concise Summary (1–2 Sentences)
                  </label>
                  <textarea
                    rows={2}
                    value={shortOverview}
                    onChange={(e) => setShortOverview(e.target.value)}
                    placeholder="Concise overview highlighted at the opening of the project monograph..."
                    className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-taupe text-xs font-sans text-walnut-dark rounded-xs focus:outline-none focus:border-olive focus:bg-white"
                  />
                </div>
              </div>

              {/* SECTION 5: Tagline */}
              <div className="bg-white border border-taupe p-5 sm:p-6 rounded-xs space-y-3">
                <div className="flex items-center space-x-2 border-b border-taupe-light pb-2.5">
                  <span className="text-[11px] font-mono font-medium text-olive-dark">05</span>
                  <h3 className="font-serif text-lg text-walnut-dark">Tagline</h3>
                </div>

                <div>
                  <label className="block text-xs font-sans text-walnut mb-1.5">
                    Brief Monograph Summary
                  </label>
                  <input
                    type="text"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    placeholder="e.g. A sanctuary of subdued light, limewashed plaster, and solid white oak."
                    className="w-full px-3.5 py-2 bg-[#FAF8F5] border border-taupe text-xs font-sans text-walnut-dark rounded-xs focus:outline-none focus:border-olive focus:bg-white"
                  />
                </div>
              </div>

              {/* SECTION 6: Detailed Description */}
              <div className="bg-white border border-taupe p-5 sm:p-6 rounded-xs space-y-3">
                <div className="flex items-center space-x-2 border-b border-taupe-light pb-2.5">
                  <span className="text-[11px] font-mono font-medium text-olive-dark">06</span>
                  <h3 className="font-serif text-lg text-walnut-dark">
                    Detailed Description <span className="text-olive">*</span>
                  </h3>
                </div>

                <div>
                  <label className="block text-xs font-sans text-walnut mb-1.5">
                    Architectural Narrative &amp; Transformation
                  </label>
                  <textarea
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the spatial transformation, material craftsmanship, light and shadow choreography..."
                    required
                    className="w-full p-3 bg-[#FAF8F5] border border-taupe text-xs font-sans text-walnut-dark leading-relaxed rounded-xs focus:outline-none focus:border-olive focus:bg-white"
                  />
                </div>
              </div>

              {/* SECTION 7: Concept and Inspiration */}
              <div className="bg-white border border-taupe p-5 sm:p-6 rounded-xs space-y-4">
                <div className="flex items-center space-x-2 border-b border-taupe-light pb-2.5">
                  <span className="text-[11px] font-mono font-medium text-olive-dark">07</span>
                  <h3 className="font-serif text-lg text-walnut-dark">Concept &amp; Inspiration</h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-sans text-walnut mb-1.5">
                      Design Intent &amp; Spatial Philosophy
                    </label>
                    <textarea
                      rows={2}
                      value={concept}
                      onChange={(e) => setConcept(e.target.value)}
                      placeholder="Design intent, daylight choreography, and bespoke elements..."
                      className="w-full p-3 bg-[#FAF8F5] border border-taupe text-xs font-sans text-walnut-dark rounded-xs focus:outline-none focus:border-olive focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-sans text-walnut mb-1.5">
                      Signature Materials (Comma Separated)
                    </label>
                    <input
                      type="text"
                      value={materialsInput}
                      onChange={(e) => setMaterialsInput(e.target.value)}
                      placeholder="e.g. Wire-brushed White Oak, Honed Roman Travertine, Textured Lime Plaster"
                      className="w-full px-3.5 py-2 bg-[#FAF8F5] border border-taupe text-xs font-sans text-walnut-dark rounded-xs focus:outline-none focus:border-olive focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-sans text-walnut mb-1.5">
                      Key Architectural Features (One per line)
                    </label>
                    <textarea
                      rows={3}
                      value={keyFeaturesInput}
                      onChange={(e) => setKeyFeaturesInput(e.target.value)}
                      placeholder="Floor-to-ceiling pocket walnut partition&#10;Honed Roman travertine hearth&#10;Concealed perimeter lighting cove"
                      className="w-full p-3 bg-[#FAF8F5] border border-taupe text-xs font-sans text-walnut-dark rounded-xs focus:outline-none focus:border-olive focus:bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 8: Project Status and Publishing */}
              <div className="bg-white border border-taupe p-5 sm:p-6 rounded-xs space-y-4">
                <div className="flex items-center space-x-2 border-b border-taupe-light pb-2.5">
                  <span className="text-[11px] font-mono font-medium text-olive-dark">08</span>
                  <h3 className="font-serif text-lg text-walnut-dark">Project Status &amp; Publishing</h3>
                </div>

                <div className="space-y-3">
                  <label className="flex items-start space-x-3 cursor-pointer p-3 bg-[#FAF8F5] border border-taupe rounded-xs hover:border-walnut transition-colors">
                    <input
                      type="checkbox"
                      checked={isPublished}
                      onChange={(e) => setIsPublished(e.target.checked)}
                      className="w-4 h-4 mt-0.5 text-olive accent-olive"
                    />
                    <div>
                      <span className="text-xs font-sans text-walnut font-medium block">
                        Publish on Public Website
                      </span>
                      <span className="text-[11px] font-sans text-taupe-dark">
                        When unchecked, this project remains a confidential studio draft visible only in the Admin Dashboard.
                      </span>
                    </div>
                  </label>

                  <label className="flex items-start space-x-3 cursor-pointer p-3 bg-[#FAF8F5] border border-taupe rounded-xs hover:border-walnut transition-colors">
                    <input
                      type="checkbox"
                      checked={featured}
                      onChange={(e) => setFeatured(e.target.checked)}
                      className="w-4 h-4 mt-0.5 text-olive accent-olive"
                    />
                    <div>
                      <span className="text-xs font-sans text-walnut font-medium block">
                        Pin as Featured Project
                      </span>
                      <span className="text-[11px] font-sans text-taupe-dark">
                        Featured projects are highlighted at the top of the homepage portfolio carousel.
                      </span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Modal Action Buttons */}
              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-taupe">
                <button
                  type="button"
                  onClick={() => setIsCreatingNew(false)}
                  className="px-5 py-2.5 border border-taupe text-walnut hover:border-walnut text-xs font-sans tracking-wide rounded-xs bg-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-7 py-2.5 bg-walnut text-ivory-light hover:bg-walnut-dark text-xs font-sans font-medium tracking-wide rounded-xs transition-colors shadow-xs"
                >
                  {editingProject ? 'Save Changes' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          DELETE CONFIRMATION
      ====================================================================== */}
      {projectToDelete && (
        <div className="fixed inset-0 z-50 bg-charcoal-dark/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-taupe p-6 sm:p-8 max-w-md w-full shadow-2xl rounded-xs">
            <div className="w-10 h-10 bg-red-50 text-red-700 flex items-center justify-center mb-4 rounded-xs border border-red-200">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>

            <h3 className="font-serif text-xl text-walnut-dark mb-2">Delete Portfolio Project?</h3>
            <p className="text-xs text-walnut/70 font-sans leading-relaxed mb-6">
              Are you sure you want to remove <strong>&ldquo;{projectToDelete.title}&rdquo;</strong>?
              This will remove it from both your studio database and the public website portfolio.
            </p>

            <div className="flex space-x-3">
              <button
                type="button"
                onClick={async () => {
                  setActionError('');
                  try {
                    await onDeleteProject(projectToDelete.id);
                    setProjectToDelete(null);
                  } catch (err: any) {
                    setActionError(err?.message || 'Could not delete project from Supabase.');
                    setProjectToDelete(null);
                  }
                }}
                className="flex-1 py-2.5 bg-red-700 hover:bg-red-800 text-white text-xs font-sans tracking-wide rounded-xs"
              >
                Confirm Delete
              </button>
              <button
                type="button"
                onClick={() => setProjectToDelete(null)}
                className="px-5 py-2.5 border border-taupe text-walnut text-xs font-sans tracking-wide rounded-xs"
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
