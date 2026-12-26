import { Link } from 'react-router-dom';
import { FaHome } from 'react-icons/fa';
import BrandLogo from '../Components/BrandLogo';

export default function NotFound() {
  return (
    <div className="bg-[#070707] text-white min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md space-y-4">
        <BrandLogo className="h-16 w-auto mx-auto" />
        <p className="font-mono text-sm font-bold text-[#FF5A00] tabular-nums">404</p>
        <h1 className="font-display text-6xl font-extrabold text-white">Page Not Found</h1>
        <p className="text-neutral-400 text-sm leading-relaxed">
          The fitness page or workout routine you are looking for doesn&apos;t exist or was moved.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white font-bold text-sm transition-colors"
          >
            <FaHome />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
