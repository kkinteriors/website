import React, { useState } from 'react';
import type { Project, ProjectVideo } from '../types';
import { uploadStudioAsset } from '../services/mediaUploadHelper';
import { Check, Edit2, Eye, EyeOff, Film, Plus, Trash2, Upload, X } from 'lucide-react';

interface AdminVideosProps {
  videos: ProjectVideo[];
  projects: Project[];
  onCreate: (item: Omit<ProjectVideo, 'id'>) => Promise<void>;
  onUpdate: (id: string, updates: Partial<ProjectVideo>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const CATEGORIES: ProjectVideo['category'][] = [
  'Before & After',
  'Room Transformation',
  'Site Walkthrough',
  'Material Showcase',
];

export const AdminVideos: React.FC<AdminVideosProps> = ({
  videos,
  projects,
  onCreate,
  onUpdate,
  onDelete,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ProjectVideo | null>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProjectVideo['category']>('Before & After');
  const [aspectRatio, setAspectRatio] = useState<ProjectVideo['aspectRatio']>('16:9');
  const [projectId, setProjectId] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [caption, setCaption] = useState('');
  const [durationLabel, setDurationLabel] = useState('');
  const [isPublished, setIsPublished] = useState(true);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [uploadingThumb, setUploadingThumb] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const openAdd = () => {
    setEditing(null);
    setTitle('');
    setCategory('Before & After');
    setAspectRatio('9:16');
    setProjectId('');
    setVideoUrl('');
    setThumbnailUrl('');
    setCaption('');
    setDurationLabel('');
    setIsPublished(true);
    setUploadError('');
    setModalOpen(true);
  };

  const openEdit = (v: ProjectVideo) => {
    setEditing(v);
    setTitle(v.title);
    setCategory(v.category);
    setAspectRatio(v.aspectRatio);
    setProjectId(v.projectId || '');
    setVideoUrl(v.videoUrl);
    setThumbnailUrl(v.thumbnailUrl);
    setCaption(v.caption);
    setDurationLabel(v.durationLabel || '');
    setIsPublished(v.is_published);
    setUploadError('');
    setModalOpen(true);
  };

  const handleVideoFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingVideo(true);
    setUploadError('');
    const res = await uploadStudioAsset(file, 'videos', 'video');
    if (res.success && res.url) {
      setVideoUrl(res.url);
    } else if (res.error) {
      setUploadError(res.error);
    }
    setUploadingVideo(false);
    e.target.value = '';
  };

  const handleThumbFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingThumb(true);
    setUploadError('');
    const res = await uploadStudioAsset(file, 'thumbnails', 'image');
    if (res.success && res.url) {
      setThumbnailUrl(res.url);
    } else if (res.error) {
      setUploadError(res.error);
    }
    setUploadingThumb(false);
    e.target.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !videoUrl.trim()) return;
    const payload: Omit<ProjectVideo, 'id'> = {
      title: title.trim(),
      projectId: projectId || undefined,
      category,
      aspectRatio,
      videoUrl: videoUrl.trim(),
      thumbnailUrl: thumbnailUrl.trim(),
      caption: caption.trim(),
      durationLabel: durationLabel.trim(),
      is_published: isPublished,
    };
    if (editing) {
      await onUpdate(editing.id, payload);
    } else {
      await onCreate(payload);
    }
    setModalOpen(false);
    setEditing(null);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl text-espresso font-light">
            Project Transition Videos ({videos.length})
          </h1>
          <p className="text-xs font-sans text-taupe-dark mt-1">
            Upload before-and-after transformation reels, room walkthroughs, or paste YouTube / Vimeo / hosted MP4 URLs.
          </p>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center space-x-2 px-5 py-2.5 bg-espresso text-ivory text-xs uppercase tracking-ultra"
        >
          <Plus className="w-4 h-4 text-brass" />
          <span>Add Transition Video</span>
        </button>
      </div>

      {videos.length === 0 ? (
        <div className="bg-white border border-espresso/15 p-10 text-center space-y-2">
          <Film className="w-8 h-8 text-brass mx-auto opacity-80" />
          <p className="font-serif text-xl text-espresso">No Transformation Videos Added Yet</p>
          <p className="text-xs text-taupe-dark max-w-md mx-auto">
            Click &ldquo;Add Transition Video&rdquo; to publish room transformation reels (9:16 vertical or 16:9 landscape).
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((v) => (
            <article key={v.id} className="bg-white border border-espresso/15 flex flex-col justify-between">
              <div>
                <div className="relative h-44 bg-black/80 overflow-hidden">
                  {v.thumbnailUrl ? (
                    <img src={v.thumbnailUrl} alt={v.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-cream/60">
                      <Film className="w-8 h-8" />
                    </div>
                  )}
                  <span className="absolute top-2 left-2 text-[10px] font-mono bg-black/70 text-white px-2 py-0.5">
                    {v.category} • {v.aspectRatio}
                  </span>
                  <span
                    className={`absolute top-2 right-2 text-[10px] font-mono px-2 py-0.5 ${
                      v.is_published ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'
                    }`}
                  >
                    {v.is_published ? 'Published' : 'Draft'}
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="font-serif text-lg text-espresso">{v.title}</h3>
                  {v.caption && <p className="text-xs text-taupe-dark line-clamp-2">{v.caption}</p>}
                </div>
              </div>
              <div className="px-4 py-3 border-t border-espresso/10 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => openEdit(v)}
                    className="inline-flex items-center space-x-1 text-xs border border-espresso/20 px-2.5 py-1 text-espresso"
                  >
                    <Edit2 className="w-3 h-3" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdate(v.id, { is_published: !v.is_published })}
                    className="inline-flex items-center space-x-1 text-xs border border-espresso/20 px-2.5 py-1 text-espresso"
                  >
                    {v.is_published ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                    <span>{v.is_published ? 'Hide' : 'Publish'}</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => onDelete(v.id)}
                  className="p-1.5 text-red-700 hover:bg-red-50"
                  aria-label="Delete video"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 flex justify-center p-4 overflow-y-auto">
          <div className="relative bg-[#F5F1E9] border border-espresso/20 w-full max-w-xl my-auto shadow-2xl">
            <div className="bg-espresso text-ivory px-6 py-4 flex items-center justify-between">
              <h3 className="font-serif text-xl">
                {editing ? 'Edit Transformation Video' : 'Add Transformation Video'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1">
                  Video Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Living Salon Before & After Transformation"
                  className="w-full px-3.5 py-2 bg-white border border-espresso/20 text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ProjectVideo['category'])}
                    className="w-full px-3 py-2 bg-white border border-espresso/20 text-xs"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1">
                    Format Ratio
                  </label>
                  <select
                    value={aspectRatio}
                    onChange={(e) => setAspectRatio(e.target.value as ProjectVideo['aspectRatio'])}
                    className="w-full px-3 py-2 bg-white border border-espresso/20 text-xs"
                  >
                    <option value="9:16">9:16 Vertical Reel</option>
                    <option value="16:9">16:9 Landscape</option>
                    <option value="1:1">1:1 Square</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1">
                    Duration Label
                  </label>
                  <input
                    type="text"
                    value={durationLabel}
                    onChange={(e) => setDurationLabel(e.target.value)}
                    placeholder="e.g. 0:42"
                    className="w-full px-3 py-2 bg-white border border-espresso/20 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1">
                  Linked Project (Optional)
                </label>
                <select
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-espresso/20 text-xs"
                >
                  <option value="">Standalone Studio Film</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="bg-white border border-espresso/15 p-4 space-y-2.5">
                <label className="block text-xs uppercase tracking-ultra font-sans text-espresso">
                  Video File Upload (MP4/WebM) or YouTube/Vimeo/MP4 URL *
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="file"
                    id="studio-vid-file"
                    accept="video/*"
                    onChange={handleVideoFile}
                    className="hidden"
                  />
                  <label
                    htmlFor="studio-vid-file"
                    className="cursor-pointer inline-flex items-center space-x-1.5 px-3 py-1.5 bg-[#EAE2D5] text-xs"
                  >
                    <Upload className="w-3.5 h-3.5 text-brass" />
                    <span>{uploadingVideo ? 'Uploading Video...' : 'Upload Video'}</span>
                  </label>
                  <input
                    type="url"
                    required
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="https://... (MP4, YouTube, or Vimeo URL)"
                    className="flex-1 px-3 py-1.5 bg-[#FAF8F5] border border-espresso/20 text-xs"
                  />
                </div>
                {uploadError && <p className="text-xs text-red-700">{uploadError}</p>}
              </div>

              <div className="bg-white border border-espresso/15 p-4 space-y-2.5">
                <label className="block text-xs uppercase tracking-ultra font-sans text-espresso">
                  Cover Thumbnail Image (Lazy-loaded before play)
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="file"
                    id="studio-vid-thumb"
                    accept="image/*"
                    onChange={handleThumbFile}
                    className="hidden"
                  />
                  <label
                    htmlFor="studio-vid-thumb"
                    className="cursor-pointer inline-flex items-center space-x-1.5 px-3 py-1.5 bg-[#EAE2D5] text-xs"
                  >
                    <Upload className="w-3.5 h-3.5 text-brass" />
                    <span>{uploadingThumb ? 'Uploading...' : 'Upload Cover'}</span>
                  </label>
                  <input
                    type="url"
                    value={thumbnailUrl}
                    onChange={(e) => setThumbnailUrl(e.target.value)}
                    placeholder="Thumbnail URL..."
                    className="flex-1 px-3 py-1.5 bg-[#FAF8F5] border border-espresso/20 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1">
                  Short Caption
                </label>
                <textarea
                  rows={2}
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  className="w-full p-2.5 bg-white border border-espresso/20 text-xs"
                />
              </div>

              <label className="flex items-center space-x-2 text-xs text-espresso">
                <input
                  type="checkbox"
                  checked={isPublished}
                  onChange={(e) => setIsPublished(e.target.checked)}
                  className="w-4 h-4 accent-espresso"
                />
                <span>Publish on Public Website</span>
              </label>

              <div className="flex justify-end space-x-3 pt-3 border-t border-espresso/15">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 border border-espresso/20 text-xs uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center space-x-1.5 px-5 py-2 bg-espresso text-ivory text-xs uppercase tracking-ultra"
                >
                  <Check className="w-3.5 h-3.5 text-brass" />
                  <span>Save Video</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
