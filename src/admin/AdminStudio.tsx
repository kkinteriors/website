import React, { useEffect, useState } from 'react';
import type { MaterialItem, StudioInfo, WhyChooseItem } from '../types';
import { uploadStudioAsset } from '../services/mediaUploadHelper';
import { Check, CheckCircle2, Edit2, Plus, Save, Trash2, Upload, X } from 'lucide-react';

interface AdminStudioProps {
  studioInfo: StudioInfo;
  materials: MaterialItem[];
  onSaveStudioInfo: (updates: Partial<StudioInfo>) => Promise<{ success: boolean; error?: string }>;
  onCreateMaterial: (item: Omit<MaterialItem, 'id'>) => Promise<void>;
  onUpdateMaterial: (id: string, updates: Partial<MaterialItem>) => Promise<void>;
  onDeleteMaterial: (id: string) => Promise<void>;
}

export const AdminStudio: React.FC<AdminStudioProps> = ({
  studioInfo,
  materials,
  onSaveStudioInfo,
  onCreateMaterial,
  onUpdateMaterial,
  onDeleteMaterial,
}) => {
  const [infoForm, setInfoForm] = useState<StudioInfo>(studioInfo);
  const [savingInfo, setSavingInfo] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  // Material modal state
  const [editingMat, setEditingMat] = useState<MaterialItem | null>(null);
  const [matModalOpen, setMatModalOpen] = useState(false);
  const [matName, setMatName] = useState('');
  const [matCategory, setMatCategory] = useState('Natural Stone');
  const [matFinish, setMatFinish] = useState('');
  const [matImage, setMatImage] = useState('');
  const [matTactile, setMatTactile] = useState('');
  const [matRole, setMatRole] = useState('');
  const [matPairing, setMatPairing] = useState('');
  const [matPublished, setMatPublished] = useState(true);
  const [uploadingMat, setUploadingMat] = useState(false);
  const [uploadError, setUploadError] = useState('');

  useEffect(() => {
    setInfoForm(studioInfo);
  }, [studioInfo]);

  const handleSaveAbout = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingInfo(true);
    const res = await onSaveStudioInfo(infoForm);
    setSavingInfo(false);
    if (res.success) {
      setSavedBanner(true);
      setTimeout(() => setSavedBanner(false), 3000);
    }
  };

  const addWhyItem = () => {
    const next: WhyChooseItem = {
      id: `why-${Date.now().toString(36)}`,
      title: 'Studio Pillar Title',
      description: 'Brief, factual explanation of studio methodology.',
    };
    setInfoForm((prev) => ({
      ...prev,
      whyChooseUsItems: [...prev.whyChooseUsItems, next],
    }));
  };

  const openAddMat = () => {
    setEditingMat(null);
    setMatName('');
    setMatCategory('Natural Stone');
    setMatFinish('');
    setMatImage('https://images.unsplash.com/photo-1598880940371-c756e015fea1?auto=format&fit=crop&w=900&q=80');
    setMatTactile('');
    setMatRole('');
    setMatPairing('');
    setMatPublished(true);
    setUploadError('');
    setMatModalOpen(true);
  };

  const openEditMat = (mat: MaterialItem) => {
    setEditingMat(mat);
    setMatName(mat.name);
    setMatCategory(mat.category);
    setMatFinish(mat.finish);
    setMatImage(mat.image);
    setMatTactile(mat.tactileDescription);
    setMatRole(mat.designRole);
    setMatPairing(mat.pairingNotes);
    setMatPublished(mat.is_published !== false);
    setUploadError('');
    setMatModalOpen(true);
  };

  const handleMatPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingMat(true);
    setUploadError('');
    const res = await uploadStudioAsset(file, 'materials', 'image');
    if (res.success && res.url) {
      setMatImage(res.url);
    } else if (res.error) {
      setUploadError(res.error);
    }
    setUploadingMat(false);
    e.target.value = '';
  };

  const handleSaveMaterial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!matName.trim()) return;
    const payload: Omit<MaterialItem, 'id'> = {
      name: matName.trim(),
      category: matCategory.trim() || 'Natural Stone',
      finish: matFinish.trim(),
      image:
        matImage.trim() ||
        'https://images.unsplash.com/photo-1598880940371-c756e015fea1?auto=format&fit=crop&w=900&q=80',
      tactileDescription: matTactile.trim(),
      designRole: matRole.trim(),
      pairingNotes: matPairing.trim(),
      is_published: matPublished,
    };
    if (editingMat) {
      await onUpdateMaterial(editingMat.id, payload);
    } else {
      await onCreateMaterial(payload);
    }
    setMatModalOpen(false);
    setEditingMat(null);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl text-espresso font-light">
          Studio Information &amp; Material Library
        </h1>
        <p className="text-xs font-sans text-taupe-dark mt-1">
          Edit your About Us story, design philosophy, optional Why Choose Us pillars, and What We Use material specimens.
        </p>
      </div>

      {savedBanner && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-sans flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Studio Information saved and published cleanly.</span>
        </div>
      )}

      {/* A. About Studio & Why Choose Us */}
      <form onSubmit={handleSaveAbout} className="bg-white border border-espresso/15 p-6 sm:p-8 space-y-6">
        <div className="border-b border-espresso/10 pb-3 flex items-center justify-between">
          <h2 className="font-serif text-xl text-espresso">About Studio &amp; Philosophy</h2>
          <span className="text-[11px] font-mono text-taupe-dark">Public #about</span>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
            Editorial Headline
          </label>
          <input
            type="text"
            value={infoForm.headline}
            onChange={(e) => setInfoForm({ ...infoForm, headline: e.target.value })}
            required
            className="w-full px-3.5 py-2 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
            Studio Overview Paragraph
          </label>
          <textarea
            rows={2}
            value={infoForm.introParagraph}
            onChange={(e) => setInfoForm({ ...infoForm, introParagraph: e.target.value })}
            required
            className="w-full p-3 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
              Design Philosophy
            </label>
            <textarea
              rows={3}
              value={infoForm.philosophyText}
              onChange={(e) => setInfoForm({ ...infoForm, philosophyText: e.target.value })}
              className="w-full p-3 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
              Client Requirements Approach
            </label>
            <textarea
              rows={3}
              value={infoForm.approachText}
              onChange={(e) => setInfoForm({ ...infoForm, approachText: e.target.value })}
              className="w-full p-3 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
              Commitment to Thoughtful Spaces
            </label>
            <textarea
              rows={3}
              value={infoForm.commitmentText}
              onChange={(e) => setInfoForm({ ...infoForm, commitmentText: e.target.value })}
              className="w-full p-3 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso"
            />
          </div>
        </div>

        {/* Optional Why Choose Us Toggle */}
        <div className="pt-4 border-t border-espresso/10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex items-center space-x-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={infoForm.whyChooseUsEnabled}
                onChange={(e) =>
                  setInfoForm({ ...infoForm, whyChooseUsEnabled: e.target.checked })
                }
                className="w-4 h-4 accent-espresso"
              />
              <span className="text-xs font-sans font-medium text-espresso">
                Enable Optional &ldquo;Why Work With Us&rdquo; Pillars in About Studio
              </span>
            </label>

            {infoForm.whyChooseUsEnabled && (
              <button
                type="button"
                onClick={addWhyItem}
                className="inline-flex items-center space-x-1 text-xs uppercase tracking-wider px-3 py-1.5 border border-espresso/25 text-espresso hover:bg-espresso hover:text-ivory"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Pillar</span>
              </button>
            )}
          </div>

          {infoForm.whyChooseUsEnabled && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {infoForm.whyChooseUsItems.map((item, idx) => (
                <div key={item.id} className="p-3 bg-[#FAF8F5] border border-espresso/15 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-taupe-dark">Pillar 0{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setInfoForm((prev) => ({
                          ...prev,
                          whyChooseUsItems: prev.whyChooseUsItems.filter((w) => w.id !== item.id),
                        }))
                      }
                      className="text-red-700 text-[10px] hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) =>
                      setInfoForm((prev) => ({
                        ...prev,
                        whyChooseUsItems: prev.whyChooseUsItems.map((w) =>
                          w.id === item.id ? { ...w, title: e.target.value } : w
                        ),
                      }))
                    }
                    className="w-full px-2.5 py-1.5 bg-white border border-espresso/20 text-xs font-medium"
                  />
                  <textarea
                    rows={2}
                    value={item.description}
                    onChange={(e) =>
                      setInfoForm((prev) => ({
                        ...prev,
                        whyChooseUsItems: prev.whyChooseUsItems.map((w) =>
                          w.id === item.id ? { ...w, description: e.target.value } : w
                        ),
                      }))
                    }
                    className="w-full p-2 bg-white border border-espresso/20 text-xs"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={savingInfo}
            className="inline-flex items-center space-x-2 px-6 py-2.5 bg-espresso text-ivory text-xs uppercase tracking-ultra"
          >
            <Save className="w-4 h-4 text-brass" />
            <span>{savingInfo ? 'Saving...' : 'Save About Studio'}</span>
          </button>
        </div>
      </form>

      {/* B. What We Use — Materials CRUD */}
      <div className="bg-white border border-espresso/15 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-espresso/10 pb-4">
          <div>
            <h2 className="font-serif text-xl text-espresso">
              What We Use — Materials &amp; Finishes ({materials.length})
            </h2>
            <p className="text-xs text-taupe-dark mt-0.5">
              Manage the interactive specimen tray displayed under your Material Library.
            </p>
          </div>
          <button
            type="button"
            onClick={openAddMat}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-espresso text-ivory text-xs uppercase tracking-ultra"
          >
            <Plus className="w-3.5 h-3.5 text-brass" />
            <span>Add Material</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {materials.map((mat) => (
            <div key={mat.id} className="border border-espresso/15 bg-[#FAF8F5] flex flex-col justify-between">
              <div>
                <div className="relative h-40 overflow-hidden bg-espresso/10">
                  <img src={mat.image} alt={mat.name} className="w-full h-full object-cover" />
                  <span className="absolute top-2 left-2 text-[10px] font-mono bg-black/65 text-white px-2 py-0.5">
                    {mat.category}
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="font-serif text-lg text-espresso">{mat.name}</h3>
                  <p className="text-[11px] text-brass-dark font-sans">{mat.finish}</p>
                  <p className="text-xs text-taupe-dark line-clamp-2 pt-1">
                    {mat.tactileDescription}
                  </p>
                </div>
              </div>
              <div className="px-4 py-3 border-t border-espresso/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => openEditMat(mat)}
                  className="inline-flex items-center space-x-1 text-xs text-espresso hover:text-brass-dark"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteMaterial(mat.id)}
                  className="text-red-700 hover:text-red-900 p-1"
                  aria-label={`Delete ${mat.name}`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {matModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 flex justify-center p-4 overflow-y-auto">
          <div className="relative bg-[#F5F1E9] border border-espresso/20 w-full max-w-xl my-auto shadow-2xl">
            <div className="bg-espresso text-ivory px-6 py-4 flex items-center justify-between">
              <h3 className="font-serif text-xl">{editingMat ? 'Edit Material' : 'Add Material Specimen'}</h3>
              <button type="button" onClick={() => setMatModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveMaterial} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1">
                    Material Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={matName}
                    onChange={(e) => setMatName(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-espresso/20 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    value={matCategory}
                    onChange={(e) => setMatCategory(e.target.value)}
                    placeholder="Natural Stone / Timber / Textiles"
                    className="w-full px-3 py-2 bg-white border border-espresso/20 text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1">
                  Finish Specification
                </label>
                <input
                  type="text"
                  value={matFinish}
                  onChange={(e) => setMatFinish(e.target.value)}
                  placeholder="e.g. Honed matte, wire-brushed oil"
                  className="w-full px-3 py-2 bg-white border border-espresso/20 text-xs"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-ultra font-sans text-espresso">
                  Swatch Photograph
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="file"
                    id="mat-img-upload"
                    accept="image/*"
                    onChange={handleMatPhotoUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="mat-img-upload"
                    className="cursor-pointer inline-flex items-center space-x-1.5 px-3 py-1.5 bg-[#EAE2D5] text-xs"
                  >
                    <Upload className="w-3.5 h-3.5 text-brass" />
                    <span>{uploadingMat ? 'Uploading...' : 'Upload Image'}</span>
                  </label>
                  <input
                    type="text"
                    value={matImage}
                    onChange={(e) => setMatImage(e.target.value)}
                    placeholder="Image URL..."
                    className="flex-1 px-3 py-1.5 bg-white border border-espresso/20 text-xs"
                  />
                </div>
                {uploadError && <p className="text-xs text-red-700">{uploadError}</p>}
              </div>
              <div>
                <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1">
                  Tactile Experience
                </label>
                <textarea
                  rows={2}
                  value={matTactile}
                  onChange={(e) => setMatTactile(e.target.value)}
                  className="w-full p-2.5 bg-white border border-espresso/20 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1">
                  Architectural Role
                </label>
                <textarea
                  rows={2}
                  value={matRole}
                  onChange={(e) => setMatRole(e.target.value)}
                  className="w-full p-2.5 bg-white border border-espresso/20 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1">
                  Harmonious Pairing Notes
                </label>
                <input
                  type="text"
                  value={matPairing}
                  onChange={(e) => setMatPairing(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-espresso/20 text-xs"
                />
              </div>
              <label className="flex items-center space-x-2 text-xs text-espresso">
                <input
                  type="checkbox"
                  checked={matPublished}
                  onChange={(e) => setMatPublished(e.target.checked)}
                  className="w-4 h-4 accent-espresso"
                />
                <span>Published in Public Material Board</span>
              </label>
              <div className="flex justify-end space-x-3 pt-3 border-t border-espresso/15">
                <button
                  type="button"
                  onClick={() => setMatModalOpen(false)}
                  className="px-4 py-2 border border-espresso/20 text-xs uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center space-x-1.5 px-5 py-2 bg-espresso text-ivory text-xs uppercase tracking-ultra"
                >
                  <Check className="w-3.5 h-3.5 text-brass" />
                  <span>Save Material</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
