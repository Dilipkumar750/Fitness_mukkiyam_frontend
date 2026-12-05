import { useState } from 'react';
import { FaDumbbell } from 'react-icons/fa';

export default function ImageWithFallback({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle = 'Fitness Mukkiyam',
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#141414] border border-white/10 text-center p-6 ${containerClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-10 h-10 rounded-lg bg-[#FF5A00]/15 text-[#FF5A00] flex items-center justify-center mb-2">
          <FaDumbbell className="text-lg" />
        </div>
        <span className="font-display text-lg font-bold text-white tracking-wide">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
