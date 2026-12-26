import logoImg from '../assets/logo.png';
import markImg from '../assets/favicon-bg.png';

export default function BrandLogo({
  variant = 'full',
  className = '',
  alt = 'Fitness Mukkiyam — Stronger Healthier Happier',
}) {
  if (variant === 'mark') {
    return (
      <img
        src={markImg}
        alt={alt}
        className={`object-contain select-none rounded-md bg-white p-0.5 ${className}`}
      />
    );
  }

  return (
    <img
      src={logoImg}
      alt={alt}
      className={`object-contain select-none drop-shadow-[0_2px_10px_rgba(255,90,0,0.22)] ${className}`}
    />
  );
}
