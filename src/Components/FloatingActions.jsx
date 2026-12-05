import { FaWhatsapp } from 'react-icons/fa';

export default function FloatingActions() {
  return (
    <div className="hidden sm:block fixed bottom-5 right-5 z-40">
      <a
        href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book ₹1 Trial on WhatsApp"
        className="group h-11 px-4 bg-[#070707] hover:bg-[#FF5500] text-white border border-white/25 hover:border-[#FF5500] shadow-lg inline-flex items-center gap-2 text-xs font-bold tracking-wide transition-colors duration-150"
      >
        <FaWhatsapp className="text-[#FF5500] group-hover:text-white text-base transition-colors" />
        <span>WhatsApp ₹1 Trial</span>
      </a>
    </div>
  );
}
