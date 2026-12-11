import {ExternalLink, Instagram} from 'lucide-react';
import {GYM_CONTACT} from '../data/gymData';
import {GymImage} from './GymImage';

const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    title: 'Morning Barbell Strength Session',
    caption: 'Heavy squats and compound form coaching at the Vikas Nagar floor.',
    src: '/src/assets/images/hero_rav_gym_1796929350710.jpg',
    alt: 'RAV GYM morning strength workout on Instagram',
  },
  {
    id: 'ig-2',
    title: 'Deadlifts & Athletic Conditioning',
    caption: 'No Excuse, Only Results. Daily transformation energy with our members.',
    src: '/src/assets/images/gallery_workout_zone_1796929352113.jpg',
    alt: 'Deadlift and sled conditioning training at RAV GYM',
  },
  {
    id: 'ig-3',
    title: 'Cardio & Sprint Turf Drills',
    caption: 'Fat-loss sprints, endurance intervals, and evening training highlights.',
    src: '/src/assets/images/gallery_cardio_turf_1796929353222.jpg',
    alt: 'Cardio and sprint turf workout zone at RAV GYM',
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

        {/* 3 Gym-Themed Instagram Post Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href={GYM_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900/70 hover:border-yellow-400/70 transition-colors duration-150"
            >
              <div className="aspect-square w-full overflow-hidden bg-zinc-900">
                <GymImage
                  src={post.src}
                  alt={post.alt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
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
