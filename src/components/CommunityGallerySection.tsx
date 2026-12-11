import {ChangeEvent, FormEvent, useEffect, useState} from 'react';
import {
  Camera,
  CheckCircle2,
  Expand,
  Film,
  Upload,
  X,
} from 'lucide-react';
import {
  COMMUNITY_GALLERY_ITEMS,
  CommunityMediaItem,
} from '../data/gymData';
import {GymImage} from './GymImage';

interface PendingSubmission {
  id: string;
  memberName: string;
  caption: string;
  mediaType: 'image' | 'video';
  previewUrl: string;
  fileName: string;
  submittedAt: string;
}

const PENDING_SUBMISSIONS_KEY = 'rav_gym_pending_community_uploads_v1';

export function CommunityGallerySection() {
  const [formOpen, setFormOpen] = useState(false);
  const [memberName, setMemberName] = useState('');
  const [caption, setCaption] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);
  const [pendingSubmissions, setPendingSubmissions] = useState<
    PendingSubmission[]
  >([]);
  const [lightboxItem, setLightboxItem] = useState<CommunityMediaItem | null>(
    null
  );

  // Clean up object URLs on change/unmount
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormError(null);
    const file = e.target.files?.[0];
    if (!file) {
      setSelectedFile(null);
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        setPreviewUrl(null);
      }
      return;
    }

    const isVideo = file.type.startsWith('video/');
    const isImage = file.type.startsWith('image/');
    if (!isImage && !isVideo) {
      setFormError('Please select a valid image or video file.');
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setSelectedFile(file);
    setMediaType(isVideo ? 'video' : 'image');
    setPreviewUrl(nextUrl);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = memberName.trim();
    const trimmedCaption = caption.trim();

    if (!trimmedName) {
      setFormError('Please enter your name.');
      return;
    }
    if (!selectedFile || !previewUrl) {
      setFormError('Please upload a photo or video file.');
      return;
    }
    if (!trimmedCaption) {
      setFormError('Please write a short caption for your workout post.');
      return;
    }

    const newPending: PendingSubmission = {
      id: `pending-${Date.now()}`,
      memberName: trimmedName,
      caption: trimmedCaption,
      mediaType,
      previewUrl,
      fileName: selectedFile.name,
      submittedAt: 'Just now · Pending Review',
    };

    setPendingSubmissions((prev) => [newPending, ...prev]);

    try {
      const existingRaw = localStorage.getItem(PENDING_SUBMISSIONS_KEY);
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      const updated = [
        {
          id: newPending.id,
          memberName: trimmedName,
          caption: trimmedCaption,
          mediaType,
          fileName: selectedFile.name,
          createdAt: new Date().toISOString(),
        },
        ...(Array.isArray(existing) ? existing : []),
      ].slice(0, 20);
      localStorage.setItem(PENDING_SUBMISSIONS_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors if private mode blocks localStorage
    }

    setSubmitMessage(
      'Thanks! Your photo will appear after approval by RAV GYM team.'
    );
    setMemberName('');
    setCaption('');
    setSelectedFile(null);
    setPreviewUrl(null);
    setFormOpen(false);
  };

  return (
    <section
      id="community-gallery"
      className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Upload CTA */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-yellow-400">
              <Camera className="h-4 w-4" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-wide">
                Community Gallery - Our Members
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Community Gallery
            </h2>
            <p className="mt-2 text-base text-zinc-300">
              Real Workouts By Real Members
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setFormOpen((prev) => !prev);
              setFormError(null);
            }}
            aria-expanded={formOpen}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-yellow-400 px-5 py-3 text-sm font-bold text-zinc-950 hover:bg-yellow-300 active:scale-[0.98] transition-all duration-150 sm:w-auto whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
          >
            <Upload className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Upload Your Photo / Video</span>
          </button>
        </div>

        {/* Submission Success Banner */}
        {submitMessage && (
          <div
            role="status"
            className="mt-6 flex items-start justify-between gap-3 rounded-lg border border-emerald-500/40 bg-emerald-950/35 p-4 text-sm text-emerald-100"
          >
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold text-white">{submitMessage}</p>
                <p className="mt-0.5 text-xs text-emerald-200/80">
                  Photos are reviewed before publishing.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSubmitMessage(null)}
              aria-label="Dismiss notification"
              className="rounded p-1 text-emerald-200 hover:bg-emerald-900/60 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Upload Form */}
        {formOpen && (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-6 rounded-lg border border-yellow-400/50 bg-zinc-900/80 p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-4 border-b border-zinc-800 pb-4">
              <div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Submit Your Workout Photo or Video
                </h3>
                <p className="mt-0.5 text-xs text-zinc-400">
                  Photos are reviewed before publishing.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                aria-label="Close upload form"
                className="rounded-md border border-zinc-700 bg-zinc-950 p-2 text-zinc-300 hover:border-yellow-400 hover:text-yellow-400 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="community-name"
                  className="block text-xs font-semibold text-zinc-200"
                >
                  Name
                </label>
                <input
                  id="community-name"
                  type="text"
                  value={memberName}
                  onChange={(e) => setMemberName(e.target.value)}
                  placeholder="Enter your full name"
                  className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-yellow-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="community-file"
                  className="block text-xs font-semibold text-zinc-200"
                >
                  Upload Photo / Video
                </label>
                <input
                  id="community-file"
                  type="file"
                  accept="image/*,video/*"
                  onChange={handleFileChange}
                  className="mt-1.5 block w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs text-zinc-300 file:mr-3 file:rounded file:border-0 file:bg-yellow-400 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-zinc-950 hover:file:bg-yellow-300 focus:border-yellow-400 focus:outline-none cursor-pointer"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="community-caption"
                  className="block text-xs font-semibold text-zinc-200"
                >
                  Caption
                </label>
                <textarea
                  id="community-caption"
                  rows={2}
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Share your workout, exercise, or milestone..."
                  className="mt-1.5 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-yellow-400 focus:outline-none"
                />
              </div>
            </div>

            {previewUrl && (
              <div className="mt-4 rounded-md border border-zinc-800 bg-zinc-950 p-3">
                <p className="mb-2 text-xs font-semibold text-yellow-400">
                  Selected {mediaType === 'video' ? 'Video' : 'Photo'} Preview
                </p>
                <div className="aspect-[16/10] max-w-sm overflow-hidden rounded border border-zinc-800 bg-zinc-900">
                  {mediaType === 'video' ? (
                    <video
                      src={previewUrl}
                      controls
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <img
                      src={previewUrl}
                      alt="Selected community upload preview"
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
              </div>
            )}

            {formError && (
              <p
                role="alert"
                className="mt-4 rounded-md border border-red-500/40 bg-red-950/40 px-3.5 py-2 text-xs text-red-200"
              >
                {formError}
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-zinc-400">
                Supports photos &amp; workout videos (MP4 / WebM / JPG / PNG).
              </p>
              <button
                type="submit"
                className="w-full rounded-md bg-yellow-400 px-6 py-2.5 text-sm font-bold text-zinc-950 hover:bg-yellow-300 transition-colors sm:w-auto cursor-pointer"
              >
                Submit for Review
              </button>
            </div>
          </form>
        )}

        {/* User's own pending uploads preview (never auto-published before team review) */}
        {pendingSubmissions.length > 0 && (
          <div className="mt-8 rounded-lg border border-zinc-800 bg-zinc-900/40 p-5">
            <p className="text-xs font-semibold text-yellow-400">
              Your Recent Submissions (Pending Team Approval)
            </p>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pendingSubmissions.map((item) => (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                    {item.mediaType === 'video' ? (
                      <video
                        src={item.previewUrl}
                        controls
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <img
                        src={item.previewUrl}
                        alt={`${item.memberName} pending submission`}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display text-lg font-bold text-white truncate">
                        {item.memberName}
                      </p>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-yellow-400 shrink-0">
                        {item.mediaType === 'video' ? (
                          <Film className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        Pending Review
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-zinc-300 line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Published Community Gallery Grid (Owner's uploaded real photos first) */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMMUNITY_GALLERY_ITEMS.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/70"
            >
              {item.mediaType === 'video' ? (
                <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-950">
                  <video
                    src={item.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-zinc-950 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
                >
                  <GymImage
                    src={item.src}
                    alt={item.alt}
                    className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                      item.objectPosition ?? 'object-center'
                    }`}
                    fallbackLabel={item.memberName}
                  />
                  <span className="absolute right-3 top-3 rounded-md border border-zinc-700 bg-zinc-950/80 p-2 text-zinc-200 opacity-90 group-hover:border-yellow-400 group-hover:text-yellow-400 transition-colors">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              )}

              <div className="p-4">
                <p className="text-xs font-semibold text-yellow-400">
                  RAV GYM Member Highlight
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  {item.memberName}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-zinc-400">
          Photos are reviewed before publishing.
        </p>
      </div>

      {/* Lightbox Modal for Photos & Videos */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.memberName}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close media preview"
              className="absolute right-3 top-3 z-10 rounded-md border border-zinc-700 bg-zinc-950/90 p-2 text-zinc-100 hover:border-yellow-400 hover:text-yellow-400 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="max-h-[75vh] w-full overflow-hidden bg-zinc-950">
              {lightboxItem.mediaType === 'video' ? (
                <video
                  src={lightboxItem.src}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full max-h-[70vh] w-full object-contain"
                />
              ) : (
                <GymImage
                  src={lightboxItem.src}
                  alt={lightboxItem.alt}
                  className="h-full max-h-[70vh] w-full object-contain"
                  fallbackLabel={lightboxItem.memberName}
                />
              )}
            </div>

            <div className="border-t border-zinc-800 p-5">
              <p className="text-xs font-semibold text-yellow-400">
                Community Gallery - Our Members
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-white">
                {lightboxItem.memberName}
              </h3>
              <p className="mt-1 text-sm text-zinc-300">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
