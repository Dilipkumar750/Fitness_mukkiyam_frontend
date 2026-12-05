import { Link } from 'react-router-dom';
import { FaExclamationTriangle, FaHome } from 'react-icons/fa';

export default function NotFound() {
  return (
    <div className="bg-[#000000] text-white min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <FaExclamationTriangle className="text-6xl text-[#ff6600] mx-auto mb-4" />
        <h1 className="text-6xl font-black text-white">404</h1>
        <h2 className="text-2xl font-bold mt-2 mb-4">Page Not Found</h2>
        <p className="text-gray-400 text-sm mb-6">
          The fitness page or workout routine you are looking for doesn&apos;t exist or was relocated.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#ff6600] hover:bg-[#e65c00] text-white font-semibold rounded-full shadow-lg transition-colors"
        >
          <FaHome />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
