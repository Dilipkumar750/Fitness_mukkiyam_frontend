import { useState } from 'react';
import { FaDumbbell } from 'react-icons/fa';

// Bundle all local studio images through Vite so string paths stored in DB/data
// (e.g. "/src/assets/images/...") resolve to hashed production assets in dist/.
const bundledImages = import.meta.glob('../assets/images/*', {
  eager: true,
  import: 'default',
});

const imageByFilename = Object.fromEntries(
  Object.entries(bundledImages).map(([filePath, assetUrl]) => [
    filePath.split('/').pop(),
    assetUrl,
  ])
);

function resolveImageSrc(src) {
  if (!src || typeof src !== 'string') return '';
  const trimmed = src.trim();
  if (!trimmed) return '';

  // Map local asset paths (including legacy "/src/assets/images/..." strings)
  // to Vite's bundled asset URLs while keeping external/data URLs untouched.
  if (!/^(https?:|data:|blob:)/i.test(trimmed)) {
    const filename = trimmed.split('?')[0].split('/').pop();
    if (filename && imageByFilename[filename]) {
      return imageByFilename[filename];
    }
  }

  return trimmed;
}

export default function ImageWithFallback({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle = 'Fitness Mukkiyam',
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const resolvedSrc = resolveImageSrc(src);
  const hasError = !resolvedSrc || failedSrc === resolvedSrc;

  if (hasError) {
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
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(resolvedSrc)}
      className={className}
    />
  );
}
