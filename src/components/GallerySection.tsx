import {useEffect, useState} from 'react';
import {Expand, X} from 'lucide-react';
import {GALLERY_PHOTOS, GalleryPhoto} from '../data/gymData';
import {GymImage} from './GymImage';

type GalleryFilter = 'All' | GalleryPhoto['category'];

const FILTER_OPTIONS: GalleryFilter[] = [
  'All',
  'Strength Floor',
  'Bench & Machines',
  'Members & Coaching',
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  const visiblePhotos =
    filter === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === filter);

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPhoto(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPhoto]);

  return (
    <section
      id="gallery"
      className="border-b border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-yellow-400 uppercase">
              Inside RAV GYM
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Iron Room &amp; Workout Gallery
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter gym gallery photos"
            className="flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === option
                    ? 'bg-yellow-400 text-zinc-950 font-bold'
                    : 'border border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-yellow-400/60 hover:text-white'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePhotos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedPhoto(photo)}
              className="group relative overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900 text-left hover:border-yellow-400/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400 transition-colors cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <GymImage
                  src={photo.src}
                  alt={photo.alt}
                  className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                    photo.objectPosition ?? 'object-center'
                  }`}
                  fallbackLabel={photo.title}
                />
              </div>

              <div
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950 via-zinc-950/75 to-transparent p-4 pt-12"
                aria-hidden="true"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-yellow-400">
                    {photo.category}
                  </p>
                  <p className="mt-0.5 font-display text-xl font-bold text-white truncate">
                    {photo.title}
                  </p>
                </div>
                <span className="shrink-0 rounded-md border border-zinc-700 bg-zinc-950/80 p-2 text-zinc-200 group-hover:border-yellow-400 group-hover:text-yellow-400 transition-colors">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900"
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photo preview"
              className="absolute right-3 top-3 z-10 rounded-md border border-zinc-700 bg-zinc-950/90 p-2 text-zinc-100 hover:border-yellow-400 hover:text-yellow-400 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="max-h-[75vh] w-full overflow-hidden bg-zinc-950">
              <GymImage
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                className="h-full max-h-[70vh] w-full object-contain"
                fallbackLabel={selectedPhoto.title}
              />
            </div>

            <div className="border-t border-zinc-800 p-5">
              <p className="text-xs font-bold text-yellow-400">
                {selectedPhoto.category}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-white">
                {selectedPhoto.title}
              </h3>
              <p className="mt-1 text-sm text-zinc-300">{selectedPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
