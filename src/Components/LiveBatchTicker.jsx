import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function LiveBatchTicker() {
  const tickerRef = useRef(null);

  useEffect(() => {
    const el = tickerRef.current;
    if (!el) return;

    // Infinite GSAP marquee loop
    const tween = gsap.to(el, {
      xPercent: -50,
      ease: 'none',
      duration: 25,
      repeat: -1,
    });

    return () => tween.kill();
  }, []);

  const tickerItems = [
    { text: '🔴 LIVE TODAY: Mon–Sun, All 7 Days (5 AM - 10:30 AM & 4 PM - 8 PM)', highlight: true },
    { text: '🔥 Trial Class at Just ₹1 (Zero card details required)', highlight: false },
    { text: '💪 30,000+ Active Members Worldwide', highlight: false },
    { text: '⚡ 520 kcal Avg Burn per Live Session', highlight: true },
    { text: '🧘 Morning Power Yoga & Surya Namaskar • Batches from 5:00 AM', highlight: false },
    { text: '📞 Booking Hotline: +91 86374 88702 / +91 95975 57006', highlight: true },
    { text: '✉️ nknandhu.fitness@gmail.com', highlight: false },
  ];

  return (
    <div className="bg-[#000000] border-y border-[#333333] py-2.5 overflow-hidden select-none">
      <div
        ref={tickerRef}
        className="flex whitespace-nowrap items-center will-change-transform"
        style={{ width: 'fit-content' }}
      >
        {/* Render twice for continuous loop */}
        {[...tickerItems, ...tickerItems].map((item, idx) => (
          <div key={idx} className="flex items-center gap-6 mx-4">
            <span
              className={`text-xs font-black tracking-wider uppercase ${
                item.highlight
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#ff6600] to-amber-300'
                  : 'text-gray-300'
              }`}
            >
              {item.text}
            </span>
            <span className="text-gray-600">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
