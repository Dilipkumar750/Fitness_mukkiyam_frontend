import { FaWhatsapp, FaInstagram } from 'react-icons/fa';

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-14 h-14 p-3.5 bg-gradient-to-tr from-green-600 to-emerald-400 hover:from-green-500 hover:to-emerald-300 text-white rounded-full shadow-2xl shadow-green-600/40 flex items-center justify-center text-2xl transition-transform hover:scale-110 active:scale-95"
      >
        <FaWhatsapp />
      </a>

      {/* Instagram Floating Button */}
      <a
        href="https://www.instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow us on Instagram"
        className="w-14 h-14 p-3.5 bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 text-white rounded-full shadow-2xl flex items-center justify-center text-2xl transition-transform hover:scale-110 active:scale-95"
      >
        <FaInstagram />
      </a>
    </div>
  );
}
