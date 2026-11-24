import React, { useState, useEffect } from 'react';
import type { Service } from '../types';
import { uploadProjectPhotograph } from '../services/projectsService';
import { Plus, Edit2, Trash2, Eye, EyeOff, X, ArrowUp, ArrowDown, AlertTriangle, Upload, Check } from 'lucide-react';

interface AdminServicesProps {
  services: Service[];
  initialOpenNew?: boolean;
  onClearOpenNew?: () => void;
  onSaveService: (service: Omit<Service, 'id'> & { id?: string }) => Promise<void>;
  onTogglePublish: (id: string, isPublished: boolean) => Promise<void>;
  onDeleteService: (id: string) => Promise<void>;
  onReorder: (services: Service[]) => Promise<void>;
}

export const AdminServices: React.FC<AdminServicesProps> = ({
  services,
  initialOpenNew = false,
  onClearOpenNew,
  onSaveService,
  onTogglePublish,
  onDeleteService,
  onReorder,
}) => {
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [serviceToDelete, setServiceToDelete] = useState<Service | null>(null);

  // Form states
  const [number, setNumber] = useState('01');
  const [title, setTitle] = useState('');
  const [tagline, setTagline] = useState('');
  const [startingPrice, setStartingPrice] = useState('');
  const [description, setDescription] = useState('');
  const [scopeInput, setScopeInput] = useState('');
  const [image, setImage] = useState('');
  const [isPublished, setIsPublished] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  useEffect(() => {
    if (initialOpenNew) {
      setEditingService(null);
      setNumber(`0${services.length + 1}`);
      setTitle('');
      setTagline('');
      setStartingPrice('');
      setDescription('');
      setScopeInput('');
      setImage('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80');
      setIsPublished(true);
      setUploadError('');
      setIsCreatingNew(true);
      onClearOpenNew?.();
    }
  }, [initialOpenNew, services.length, onClearOpenNew]);

  const handleServiceImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    setUploadError('');
    try {
      const res = await uploadProjectPhotograph(file);
      if (res.success && res.url) {
        setImage(res.url);
      } else {
        setUploadError(res.error || 'Could not upload service photograph.');
      }
    } catch (err: any) {
      setUploadError(err.message || 'Upload error.');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleOpenAddModal = () => {
    setEditingService(null);
    setNumber(`0${services.length + 1}`);
    setTitle('');
    setTagline('');
    setStartingPrice('');
    setDescription('');
    setScopeInput('');
    setImage('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80');
    setIsPublished(true);
    setIsCreatingNew(true);
  };

  const handleOpenEditModal = (service: Service) => {
    setEditingService(service);
    setNumber(service.number);
    setTitle(service.title);
    setTagline(service.tagline);
    setStartingPrice(service.startingPrice || '');
    setDescription(service.description);
    setScopeInput(service.scopeItems.join('\n'));
    setImage(service.image);
    setIsPublished(service.is_published !== false);
    setIsCreatingNew(true);
  };

  const handleSaveForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      alert('Please provide a service title and description.');
      return;
    }

    const scopeItems = scopeInput
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    await onSaveService({
      id: editingService?.id,
      number: number.trim() || '01',
      title: title.trim(),
      tagline: tagline.trim(),
      startingPrice: startingPrice.trim(),
      description: description.trim(),
      scopeItems: scopeItems.length > 0 ? scopeItems : ['Architectural layout & spatial planning'],
      image: image.trim() || 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
      is_published: isPublished,
    });

    setIsCreatingNew(false);
    setEditingService(null);
  };

  const handleMoveUp = async (index: number) => {
    if (index === 0) return;
    const reordered = [...services];
    const temp = reordered[index];
    reordered[index] = reordered[index - 1];
    reordered[index - 1] = temp;
    const updated = reordered.map((s, idx) => ({ ...s, display_order: idx + 1 }));
    await onReorder(updated);
  };

  const handleMoveDown = async (index: number) => {
    if (index === services.length - 1) return;
    const reordered = [...services];
    const temp = reordered[index];
    reordered[index] = reordered[index + 1];
    reordered[index + 1] = temp;
    const updated = reordered.map((s, idx) => ({ ...s, display_order: idx + 1 }));
    await onReorder(updated);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl text-espresso font-light">
            Manage Studio Services
          </h1>
          <p className="text-xs font-sans text-taupe-dark mt-1">
            Edit architectural scopes of practice, update descriptions, and toggle visibility on the public site.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAddModal}
          className="inline-flex items-center space-x-2 px-5 py-2.5 bg-espresso text-ivory hover:bg-espresso-light text-xs font-sans uppercase tracking-ultra transition-all shadow-xs"
        >
          <Plus className="w-3.5 h-3.5 text-brass" />
          <span>Add New Service</span>
        </button>
      </div>

      {/* Services List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service, idx) => {
          const isPub = service.is_published !== false;

          return (
            <div
              key={service.id}
              className={`bg-white border transition-all duration-300 shadow-xs flex flex-col justify-between p-6 ${
                isPub ? 'border-espresso/15 hover:border-brass' : 'border-espresso/10 opacity-70 bg-[#FAF8F5]'
              }`}
            >
              <div>
                {/* Header line with Number and Publish Toggle */}
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-espresso/10">
                  <div className="flex items-center space-x-2.5">
                    <span className="font-mono text-sm text-brass font-medium">
                      {service.number}
                    </span>
                    <span className="text-taupe">•</span>
                    <span className="text-[11px] font-sans uppercase tracking-wider text-taupe-dark">
                      Architectural Discipline
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onTogglePublish(service.id, !isPub)}
                    title={isPub ? 'Click to hide from website' : 'Click to publish on website'}
                    className={`inline-flex items-center space-x-1 px-2.5 py-1 text-[10px] font-sans uppercase tracking-wider transition-colors shadow-xs ${
                      isPub
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'bg-stone-800 text-stone-200 hover:bg-stone-900'
                    }`}
                  >
                    {isPub ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    <span>{isPub ? 'Visible' : 'Hidden'}</span>
                  </button>
                </div>

                {/* Service Details */}
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-20 h-20 object-cover border border-espresso/15 shrink-0"
                  />
                  <div>
                    <h3 className="font-serif text-xl text-espresso font-normal mb-1">
                      {service.title}
                    </h3>
                    <p className="text-xs font-sans text-taupe-dark italic line-clamp-1 mb-1">
                      &ldquo;{service.tagline}&rdquo;
                    </p>
                    <p className="text-xs font-sans text-espresso/70 line-clamp-2 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Scope items preview */}
                <div className="bg-[#FAF8F5] p-3 text-[11px] font-sans text-espresso/80 space-y-1 mb-4">
                  <span className="font-medium uppercase tracking-wider text-[10px] text-taupe-dark block mb-1">
                    Key Scope Deliverables:
                  </span>
                  {service.scopeItems.slice(0, 3).map((item, i) => (
                    <div key={i} className="flex items-center space-x-1.5">
                      <span className="w-1 h-1 rounded-full bg-brass" />
                      <span className="line-clamp-1">{item}</span>
                    </div>
                  ))}
                  {service.scopeItems.length > 3 && (
                    <span className="text-[10px] text-taupe italic block pt-0.5">
                      + {service.scopeItems.length - 3} additional scope items
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-3 border-t border-espresso/10 flex items-center justify-between text-xs font-sans">
                {/* Reorder Buttons */}
                <div className="flex items-center space-x-1">
                  <button
                    type="button"
                    onClick={() => handleMoveUp(idx)}
                    disabled={idx === 0}
                    title="Move up"
                    className="p-1 text-taupe hover:text-espresso disabled:opacity-20 border border-espresso/10"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMoveDown(idx)}
                    disabled={idx === services.length - 1}
                    title="Move down"
                    className="p-1 text-taupe hover:text-espresso disabled:opacity-20 border border-espresso/10"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => handleOpenEditModal(service)}
                    className="inline-flex items-center space-x-1 px-3 py-1 bg-white border border-espresso/20 text-espresso hover:border-espresso text-[11px] uppercase tracking-wider"
                  >
                    <Edit2 className="w-3 h-3" />
                    <span>Edit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setServiceToDelete(service)}
                    className="p-1.5 text-red-700 hover:text-red-900 border border-red-200"
                    title="Delete Service"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* =====================================================================
          ADD / EDIT SERVICE MODAL
      ====================================================================== */}
      {isCreatingNew && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#FAF8F5] border border-espresso/20 max-w-2xl w-full shadow-2xl p-6 sm:p-8 relative my-8 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-espresso/15 pb-4 mb-6">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-taupe-dark">
                  {editingService ? 'Edit Discipline' : 'New Scope of Practice'}
                </span>
                <h2 className="font-serif text-2xl text-espresso font-light">
                  {editingService ? editingService.title : 'Add Studio Service'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCreatingNew(false)}
                className="p-1 text-taupe hover:text-espresso"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveForm} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
                    Number
                  </label>
                  <input
                    type="text"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    placeholder="01"
                    required
                    className="w-full px-3 py-2 bg-white border border-espresso/20 text-xs font-mono text-espresso focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-3">
                  <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
                    Service Title <span className="text-brass">*</span>
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Residential Architectural Interiors"
                    required
                    className="w-full px-3 py-2 bg-white border border-espresso/20 text-xs font-sans text-espresso focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
                  Tagline / Catchphrase
                </label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  placeholder="e.g. Thoughtfully designed homes that reflect the people who live in them."
                  className="w-full px-3 py-2 bg-white border border-espresso/20 text-xs font-sans text-espresso focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
                  Optional Starting Scope / Fee Label
                </label>
                <input
                  type="text"
                  value={startingPrice}
                  onChange={(e) => setStartingPrice(e.target.value)}
                  placeholder="e.g. Consultation from ₹... or Leave blank for custom quote"
                  className="w-full px-3 py-2 bg-white border border-espresso/20 text-xs font-sans text-espresso focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
                  Full Service Description <span className="text-brass">*</span>
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the architectural scope, methodologies, and execution discipline..."
                  required
                  className="w-full p-3 bg-white border border-espresso/20 text-xs font-sans text-espresso focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
                  Key Scope Items (One per line)
                </label>
                <textarea
                  rows={4}
                  value={scopeInput}
                  onChange={(e) => setScopeInput(e.target.value)}
                  placeholder="Comprehensive spatial planning&#10;Custom millwork &amp; cabinetry&#10;Turnkey site supervision"
                  className="w-full p-3 bg-white border border-espresso/20 text-xs font-sans text-espresso focus:outline-none font-mono"
                />
              </div>

              <div className="space-y-3">
                <label className="block text-xs uppercase tracking-ultra font-sans text-espresso">
                  Service Photograph
                </label>

                <div className="border-2 border-dashed border-espresso/20 p-4 bg-white text-center hover:border-brass transition-colors">
                  <input
                    type="file"
                    id="service-photo-input"
                    accept="image/*"
                    onChange={handleServiceImageUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="service-photo-input"
                    className="cursor-pointer inline-flex flex-col items-center justify-center space-y-1"
                  >
                    <Upload className="w-5 h-5 text-brass" />
                    <span className="text-xs font-sans text-espresso font-medium">
                      {isUploading ? 'Uploading photograph...' : 'Click to upload photograph from your device'}
                    </span>
                    <span className="text-[10px] text-taupe font-sans">
                      PNG, JPG, or WebP up to 10MB
                    </span>
                  </label>
                  {uploadError && <p className="mt-2 text-xs text-red-600 font-sans">{uploadError}</p>}
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-[11px] text-taupe uppercase font-mono">or Image URL:</span>
                  <input
                    type="text"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="flex-1 px-3 py-1.5 bg-white border border-espresso/20 text-xs font-sans text-espresso focus:outline-none"
                  />
                </div>

                {image && (
                  <div className="flex items-center space-x-3 p-2 bg-[#EAE2D5]/40 border border-espresso/10">
                    <img
                      src={image}
                      alt="Service preview"
                      className="w-16 h-12 object-cover border border-espresso/20"
                    />
                    <span className="text-xs text-espresso/80 font-sans flex items-center space-x-1">
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Photograph ready</span>
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-espresso/15">
                <label className="flex items-center space-x-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPublished}
                    onChange={(e) => setIsPublished(e.target.checked)}
                    className="w-4 h-4 text-espresso accent-espresso"
                  />
                  <span className="text-xs font-sans text-espresso font-medium">
                    Show on Public Website
                  </span>
                </label>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-espresso/15">
                <button
                  type="button"
                  onClick={() => setIsCreatingNew(false)}
                  className="px-5 py-2 border border-espresso/20 text-espresso text-xs font-sans uppercase tracking-ultra"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-8 py-2 bg-espresso text-ivory hover:bg-espresso-light text-xs font-sans uppercase tracking-ultra font-medium"
                >
                  Save Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          CONFIRM DELETE
      ====================================================================== */}
      {serviceToDelete && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-white border border-espresso/20 p-6 sm:p-8 max-w-md w-full shadow-2xl">
            <div className="w-10 h-10 bg-red-100 text-red-700 flex items-center justify-center mb-4">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>

            <h3 className="font-serif text-xl text-espresso mb-2">Delete Service?</h3>
            <p className="text-xs text-espresso/70 font-sans leading-relaxed mb-6">
              Are you sure you want to remove <strong>&ldquo;{serviceToDelete.title}&rdquo;</strong>?
              This will remove it from both your admin database and the public website services section.
            </p>

            <div className="flex space-x-3">
              <button
                type="button"
                onClick={async () => {
                  await onDeleteService(serviceToDelete.id);
                  setServiceToDelete(null);
                }}
                className="flex-1 py-2.5 bg-red-700 hover:bg-red-800 text-white text-xs font-sans uppercase tracking-ultra"
              >
                Confirm Delete
              </button>
              <button
                type="button"
                onClick={() => setServiceToDelete(null)}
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
