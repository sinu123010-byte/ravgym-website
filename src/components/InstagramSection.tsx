import {ExternalLink, Instagram} from 'lucide-react';
import {GYM_CONTACT} from '../data/gymData';
import {GymImage} from './GymImage';

const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    title: 'Main Strength & Dumbbell Floor',
    caption: 'Leg press, squat rack, and organized dumbbells ready at Vikas Nagar.',
    src: '/assets/aistudio/motion_photo_419228907756202432_9364bb87.jpg',
    alt: 'RAV GYM main strength floor on Instagram',
    objectPosition: 'object-center',
  },
  {
    id: 'ig-2',
    title: 'Unisex Member Community',
    caption: 'No Excuse, Only Results. Daily transformation energy with our members.',
    src: '/assets/aistudio/motion_photo_6820596552862428347_254f4633.jpg',
    alt: 'RAV GYM members and trainer on Instagram',
    objectPosition: 'object-top',
  },
  {
    id: 'ig-3',
    title: 'Barbell Bench & Machine Zone',
    caption: 'Flat and incline barbell stations for consistent strength progression.',
    src: '/assets/aistudio/motion_photo_2668151687613812027_17ce4bd9.jpg',
    alt: 'Barbell bench press stations at RAV GYM',
    objectPosition: 'object-center',
  },
];

export function InstagramSection() {
  return (
    <section
      id="instagram"
      className="border-t border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 text-yellow-400">
            <Instagram className="h-5 w-5" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-wide">
              {GYM_CONTACT.instagramHandle}
            </span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Follow Us On Instagram
          </h2>
          <p className="mt-3 text-base text-zinc-300">
            Daily Workouts, Transformations &amp; Gym Updates
          </p>
        </div>

        {/* 3 Real Gym-Themed Instagram Post Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href={GYM_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/70 hover:border-yellow-400/70 transition-colors duration-150"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-900">
                <GymImage
                  src={post.src}
                  alt={post.alt}
                  className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${post.objectPosition}`}
                  fallbackLabel={post.title}
                />
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-yellow-400">
                    {GYM_CONTACT.instagramHandle}
                  </span>
                  <ExternalLink
                    className="h-3.5 w-3.5 text-zinc-400 group-hover:text-yellow-400 transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-1.5 font-display text-xl font-bold text-white">
                  {post.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  {post.caption}
                </p>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={GYM_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-yellow-400 px-7 py-4 text-base font-extrabold text-zinc-950 hover:bg-yellow-300 active:scale-[0.99] transition-all duration-150 sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
          >
            <Instagram className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Follow @ravgym1513 on Instagram</span>
          </a>
        </div>
      </div>
    </section>
  );
}
