import { useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';

export default function AdminModal({ isOpen, onClose, title, subtitle, children, maxWidth = 'max-w-3xl' }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div
        className={`w-full ${maxWidth} bg-[#0E0E0E] border border-white/20 text-white flex flex-col max-h-[90vh] shadow-2xl`}
        role="dialog"
        aria-modal="true"
      >
        <div className="px-6 py-4 border-b border-white/15 flex items-center justify-between gap-4 bg-[#141414] shrink-0">
          <div>
            {subtitle && (
              <p className="font-mono text-[11px] font-semibold text-[#FF5500] uppercase">
                {subtitle}
              </p>
            )}
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-none mt-0.5">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 border border-white/20 hover:border-[#FF5500] hover:text-[#FF5500] flex items-center justify-center text-neutral-300 transition-colors"
            aria-label="Close modal"
          >
            <FaTimes />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
}
