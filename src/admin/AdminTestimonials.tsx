import React, { useState } from 'react';
import type { Project, Testimonial } from '../types';
import { uploadStudioAsset } from '../services/mediaUploadHelper';
import { Plus, Edit2, Trash2, Eye, EyeOff, Star, Upload, X, AlertTriangle, Check } from 'lucide-react';

interface AdminTestimonialsProps {
  testimonials: Testimonial[];
  projects: Project[];
  onCreate: (item: Omit<Testimonial, 'id'>) => Promise<void>;
  onUpdate: (id: string, updates: Partial<Testimonial>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export const AdminTestimonials: React.FC<AdminTestimonialsProps> = ({
  testimonials,
  projects,
  onCreate,
  onUpdate,
  onDelete,
}) => {
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [toDelete, setToDelete] = useState<Testimonial | null>(null);

  const [clientName, setClientName] = useState('');
  const [location, setLocation] = useState('');
  const [reviewDate, setReviewDate] = useState('');
  const [projectType, setProjectType] = useState('Residential');
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [projectId, setProjectId] = useState('');
  const [clientPhoto, setClientPhoto] = useState('');
  const [photoPermission, setPhotoPermission] = useState(false);
  const [isSampleTemplate, setIsSampleTemplate] = useState(false);
  const [isPublished, setIsPublished] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const openAdd = () => {
    setEditing(null);
    setClientName('');
    setLocation('');
    setReviewDate('');
    setProjectType('Residential');
    setRating(5);
    setReviewText('');
    setProjectId('');
    setClientPhoto('');
    setPhotoPermission(false);
    setIsSampleTemplate(false);
    setIsPublished(false);
    setUploadError('');
    setIsOpen(true);
  };

  const openEdit = (item: Testimonial) => {
    setEditing(item);
    setClientName(item.clientName);
    setLocation(item.location);
    setReviewDate(item.reviewDate);
    setProjectType(item.projectType);
    setRating(item.rating);
    setReviewText(item.reviewText);
    setProjectId(item.projectId || '');
    setClientPhoto(item.clientPhoto || '');
    setPhotoPermission(Boolean(item.photoPermissionGranted));
    setIsSampleTemplate(Boolean(item.isSampleTemplate));
    setIsPublished(Boolean(item.is_published));
    setUploadError('');
    setIsOpen(true);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError('');
    const res = await uploadStudioAsset(file, 'testimonials', 'image');
    if (res.success && res.url) {
      setClientPhoto(res.url);
    } else if (res.error) {
      setUploadError(res.error);
    }
    setUploading(false);
    e.target.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !reviewText.trim()) return;

    const payload: Omit<Testimonial, 'id'> = {
      clientName: clientName.trim(),
      location: location.trim(),
      reviewDate: reviewDate.trim(),
      projectType: projectType.trim() || 'Residential',
      rating,
      reviewText: reviewText.trim(),
      projectId: projectId || undefined,
      clientPhoto: clientPhoto.trim(),
      photoPermissionGranted: photoPermission,
      isSampleTemplate,
      is_published: isSampleTemplate ? false : isPublished,
    };

    if (editing) {
      await onUpdate(editing.id, payload);
    } else {
      await onCreate(payload);
    }
    setIsOpen(false);
    setEditing(null);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl text-espresso font-light">
            Client Reviews &amp; Testimonials ({testimonials.length})
          </h1>
          <p className="text-xs font-sans text-taupe-dark mt-1">
            Publish verified reviews submitted by real clients. Sample templates remain private drafts and never display on the public website.
          </p>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center space-x-2 px-5 py-2.5 bg-espresso hover:bg-espresso-light text-ivory text-xs font-sans uppercase tracking-ultra font-medium"
        >
          <Plus className="w-4 h-4 text-brass" />
          <span>Add Verified Review</span>
        </button>
      </div>

      {testimonials.length === 0 ? (
        <div className="bg-white border border-espresso/15 p-10 text-center space-y-3">
          <p className="font-serif text-xl text-espresso">No Client Reviews Stored Yet</p>
          <p className="text-xs font-sans text-taupe-dark max-w-md mx-auto">
            Your public Reviews section cleanly displays a &ldquo;Coming Soon&rdquo; notice until you add and publish verified feedback here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t) => {
            const linkedProj = t.projectId ? projects.find((p) => p.id === t.projectId) : undefined;
            return (
              <article
                key={t.id}
                className={`bg-white border ${
                  t.is_published ? 'border-espresso/15' : 'border-dashed border-espresso/30 bg-[#FAF8F5]'
                } p-6 flex flex-col justify-between space-y-4`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < t.rating ? 'text-brass fill-brass' : 'text-espresso/20'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex items-center space-x-2">
                      {t.isSampleTemplate && (
                        <span className="text-[10px] font-mono uppercase bg-amber-100 text-amber-900 px-2 py-0.5">
                          Sample Only
                        </span>
                      )}
                      <span
                        className={`text-[10px] font-mono uppercase px-2 py-0.5 ${
                          t.is_published
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-espresso/10 text-espresso'
                        }`}
                      >
                        {t.is_published ? 'Published' : 'Draft'}
                      </span>
                    </div>
                  </div>

                  <p className="font-serif italic text-base text-espresso leading-relaxed">
                    &ldquo;{t.reviewText}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-espresso/10 space-y-3">
                  <div className="text-xs font-sans">
                    <p className="font-medium text-espresso">{t.clientName}</p>
                    <p className="text-taupe-dark">
                      {[t.projectType, t.location, t.reviewDate].filter(Boolean).join(' • ')}
                    </p>
                    {linkedProj && (
                      <p className="text-[11px] text-brass-dark mt-0.5">
                        Project: {linkedProj.title}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <button
                        type="button"
                        onClick={() => openEdit(t)}
                        className="inline-flex items-center space-x-1 px-3 py-1.5 border border-espresso/20 text-xs text-espresso hover:bg-espresso hover:text-ivory transition-colors"
                      >
                        <Edit2 className="w-3 h-3" />
                        <span>Edit</span>
                      </button>

                      {!t.isSampleTemplate && (
                        <button
                          type="button"
                          onClick={() => onUpdate(t.id, { is_published: !t.is_published })}
                          className="inline-flex items-center space-x-1 px-3 py-1.5 border border-espresso/20 text-xs text-espresso hover:bg-espresso/5"
                        >
                          {t.is_published ? (
                            <>
                              <EyeOff className="w-3 h-3 text-amber-600" />
                              <span>Hide</span>
                            </>
                          ) : (
                            <>
                              <Eye className="w-3 h-3 text-emerald-700" />
                              <span>Publish</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setToDelete(t)}
                      className="p-1.5 border border-red-200 text-red-700 hover:bg-red-50"
                      aria-label="Delete review"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs overflow-y-auto flex justify-center p-4">
          <div className="relative bg-[#F5F1E9] border border-espresso/20 w-full max-w-2xl my-auto shadow-2xl">
            <div className="bg-espresso text-ivory px-6 py-4 flex items-center justify-between">
              <h2 className="font-serif text-xl font-light">
                {editing ? 'Edit Client Review' : 'Add Client Review'}
              </h2>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-cream/70 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
                    Client Name <span className="text-brass">*</span>
                  </label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    required
                    placeholder="Verified client name"
                    className="w-full px-3.5 py-2 bg-white border border-espresso/20 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
                    City / Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. South Delhi"
                    className="w-full px-3.5 py-2 bg-white border border-espresso/20 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
                    Review Date
                  </label>
                  <input
                    type="text"
                    value={reviewDate}
                    onChange={(e) => setReviewDate(e.target.value)}
                    placeholder="e.g. October 2025"
                    className="w-full px-3.5 py-2 bg-white border border-espresso/20 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
                    Project Type
                  </label>
                  <input
                    type="text"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    placeholder="Residential / Villa / Office"
                    className="w-full px-3.5 py-2 bg-white border border-espresso/20 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
                    Rating (1–5)
                  </label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-full px-3.5 py-2 bg-white border border-espresso/20 text-xs"
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} Star{n > 1 ? 's' : ''}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
                  Associated Project (Optional)
                </label>
                <select
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                  className="w-full px-3.5 py-2 bg-white border border-espresso/20 text-xs"
                >
                  <option value="">None (General Studio Review)</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} ({p.location})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
                  Review Statement <span className="text-brass">*</span>
                </label>
                <textarea
                  rows={4}
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  required
                  placeholder="Enter exact feedback approved by the client..."
                  className="w-full p-3 bg-white border border-espresso/20 text-xs"
                />
              </div>

              <div className="bg-white border border-espresso/15 p-4 space-y-3">
                <label className="block text-xs uppercase tracking-ultra font-sans text-espresso">
                  Optional Client Portrait (Only with permission)
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="file"
                    id="rev-photo-input"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="rev-photo-input"
                    className="cursor-pointer inline-flex items-center space-x-2 px-3 py-1.5 bg-[#EAE2D5] text-xs font-sans"
                  >
                    <Upload className="w-3.5 h-3.5 text-brass" />
                    <span>{uploading ? 'Uploading...' : 'Upload Portrait'}</span>
                  </label>
                  <input
                    type="url"
                    value={clientPhoto}
                    onChange={(e) => setClientPhoto(e.target.value)}
                    placeholder="Or portrait URL..."
                    className="flex-1 px-3 py-1.5 bg-[#FAF8F5] border border-espresso/20 text-xs"
                  />
                </div>
                {uploadError && <p className="text-xs text-red-700">{uploadError}</p>}
                <label className="flex items-center space-x-2 text-xs text-espresso cursor-pointer">
                  <input
                    type="checkbox"
                    checked={photoPermission}
                    onChange={(e) => setPhotoPermission(e.target.checked)}
                    className="w-4 h-4 accent-espresso"
                  />
                  <span>Client granted explicit permission to display their photograph publicly</span>
                </label>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-espresso/15">
                <label className="flex items-center space-x-2 text-xs text-espresso cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isSampleTemplate}
                    onChange={(e) => {
                      setIsSampleTemplate(e.target.checked);
                      if (e.target.checked) setIsPublished(false);
                    }}
                    className="w-4 h-4 accent-espresso"
                  />
                  <span>Mark as private sample/template (Never publishes to public site)</span>
                </label>

                <label className="flex items-center space-x-2 text-xs text-espresso cursor-pointer">
                  <input
                    type="checkbox"
                    disabled={isSampleTemplate}
                    checked={!isSampleTemplate && isPublished}
                    onChange={(e) => setIsPublished(e.target.checked)}
                    className="w-4 h-4 accent-espresso"
                  />
                  <span className="font-medium">
                    Publish verified review on public website
                  </span>
                </label>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-espresso/15">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 border border-espresso/20 text-xs uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center space-x-1.5 px-6 py-2 bg-espresso text-ivory text-xs uppercase tracking-ultra"
                >
                  <Check className="w-3.5 h-3.5 text-brass" />
                  <span>{editing ? 'Save Review' : 'Create Review'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toDelete && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#F5F1E9] border border-espresso/20 p-6 max-w-md w-full space-y-4">
            <div className="flex items-center space-x-2 text-red-700">
              <AlertTriangle className="w-5 h-5" />
              <h3 className="font-serif text-xl text-espresso">Delete Review</h3>
            </div>
            <p className="text-xs text-espresso/80">
              Permanently delete the review from <strong>{toDelete.clientName}</strong>?
            </p>
            <div className="flex space-x-3">
              <button
                type="button"
                onClick={async () => {
                  await onDelete(toDelete.id);
                  setToDelete(null);
                }}
                className="flex-1 py-2 bg-red-700 text-white text-xs uppercase tracking-ultra"
              >
                Delete
              </button>
              <button
                type="button"
                onClick={() => setToDelete(null)}
                className="flex-1 py-2 border border-espresso/20 text-xs uppercase tracking-ultra"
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
