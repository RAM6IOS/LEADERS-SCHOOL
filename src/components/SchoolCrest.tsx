import { useState } from 'react';
import { SCHOOL_CREST_URL } from '../data/schoolData';

interface SchoolCrestProps {
  alt: string;
  className?: string;
}

export function SchoolCrest({ alt, className = 'w-12 h-12 rounded-full object-contain shrink-0' }: SchoolCrestProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} bg-royal-blue text-on-primary flex items-center justify-center border-2 border-brand-red font-display font-extrabold text-sm`}
      >
        LS
      </div>
    );
  }

  return (
    <img
      src={SCHOOL_CREST_URL}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
