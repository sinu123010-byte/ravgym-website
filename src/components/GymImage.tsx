import {useEffect, useState} from 'react';
import {Dumbbell} from 'lucide-react';

interface GymImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  eager?: boolean;
}

export function GymImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'RAV GYM Gorakhpur',
  eager = false,
}: GymImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 border border-zinc-800 p-6 text-center ${className}`}
      >
        <Dumbbell className="w-8 h-8 text-yellow-400 mb-3" aria-hidden="true" />
        <span className="font-display text-lg font-bold tracking-wide text-zinc-100 uppercase">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
