import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { FaWhatsapp, FaArrowRight } from 'react-icons/fa';
import ImageWithFallback from '../../Components/ImageWithFallback';

function useCountUp(target, duration = 1600, start = false) {
  const [value, setValue] = useState(target);
  useEffect(() => {
    if (!start || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    let startTime = null;
    let rafId = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, duration, start]);
  return value;
}

const QUICK_SLOTS = ['6:00 AM', '7:00 AM', '6:00 PM', '7:00 PM'];

export default function Hero() {
  const heroRef = useRef(null);
  const [selectedSlot, setSelectedSlot] = useState('7:00 AM');
  const [animateStats, setAnimateStats] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const membersCount = useCountUp(30000, 1600, animateStats);
  const reviewCount = useCountUp(500, 1400, animateStats);
  const coachCount = useCountUp(25, 1200, animateStats);
  const kcalCount = useCountUp(520, 1500, animateStats);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        onComplete: () => setAnimateStats(true),
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { value: `${membersCount.toLocaleString()}+`, label: 'Active Members Worldwide' },
    { value: '4.9 / 5', label: `${reviewCount}+ Verified Google Reviews` },
    { value: `${coachCount}+`, label: 'Certified Live Coaches' },
    { value: `${kcalCount} kcal`, label: 'Avg Burn per Session' },
  ];

  const trialUrl = `https://wa.me/918637488702?text=${encodeURIComponent(
    `Hi Fitness Mukkiyam! I want to book my ₹1 trial class for the ${selectedSlot} live batch.`
  )}`;

  return (
    <section ref={heroRef} className="bg-[#070707] text-white border-b border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14">
        {/* Asymmetric Poster Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch pb-12 lg:pb-16">
          {/* Left: High-Impact Condensed Poster Lockup */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="hero-stagger flex flex-wrap items-center gap-2 text-xs font-mono text-neutral-400">
                <span className="text-[#FF5A00] font-semibold">Live Online Studio</span>
                <span aria-hidden="true">/</span>
                <span>2-Way Video Coaching</span>
                <span aria-hidden="true">/</span>
                <span>Mon–Sun All 7 Days</span>
              </div>

              <h1
                className="hero-stagger font-display font-extrabold text-white leading-[0.88] tracking-tight text-balance"
                style={{ fontSize: 'clamp(3.25rem, 6vw, 5.5rem)' }}
              >
                Move daily. <br className="hidden sm:inline" />
                <span className="text-[#FF5A00]">Transform</span> your health from home.
              </h1>

              <p className="hero-stagger text-base sm:text-lg text-neutral-300 leading-relaxed max-w-xl">
                Interactive live classes in Zumba Fit, HIIT, Strength Training, and Yoga designed for
                real Indian routines. Certified coaches watch your posture and correct every rep on
                live 2-way video.
              </p>

              {/* Interactive Quick Slot Selector */}
              <div className="hero-stagger space-y-2.5 pt-1">
                <p className="text-xs font-mono text-neutral-400">
                  Pick a live batch for your ₹1 trial:
                </p>
                <div className="inline-flex flex-wrap border border-white/20 bg-[#111111]">
                  {QUICK_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`px-4 py-2.5 font-mono text-xs font-semibold tabular-nums transition-colors whitespace-nowrap ${
                        selectedSlot === slot
                          ? 'bg-[#FF5A00] text-white'
                          : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={trialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-4 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white font-bold text-sm inline-flex items-center gap-2.5 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <FaWhatsapp className="text-lg" />
                  <span>Book {selectedSlot} Trial — ₹1</span>
                </a>

                <Link
                  to="/training-plans"
                  className="px-6 py-4 bg-transparent hover:bg-white/5 text-white border border-white/25 font-semibold text-sm inline-flex items-center gap-2 transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Explore Training Plans</span>
                  <FaArrowRight className="text-xs text-[#FF5A00]" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Sharp Studio Frame Plate */}
          <div className="lg:col-span-5 hero-stagger flex flex-col">
            <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] border border-white/20 bg-[#111111] overflow-hidden">
              <ImageWithFallback
                src="/src/assets/images/hero_live_workout_1796481094833.jpg"
                alt="Fitness Mukkiyam coach leading a live two-way interactive workout session"
                fallbackTitle="Live 2-Way Studio Coaching"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent pointer-events-none" />

              {/* Crisp Corner Registration Marks */}
              <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#FF5A00] pointer-events-none" />
              <span className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#FF5A00] pointer-events-none" />

              <div className="absolute bottom-0 inset-x-0 border-t border-white/15 bg-[#070707]/90 backdrop-blur-sm p-4 sm:p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] text-[#FF5A00] font-semibold">
                    Zoom HD · Form Check
                  </p>
                  <p className="font-display text-2xl font-bold text-white leading-tight">
                    Real Coaches. Real Results.
                  </p>
                </div>
                <div className="text-right font-mono text-xs text-neutral-300 tabular-nums shrink-0">
                  <span className="block text-white font-semibold">60 Min</span>
                  <span>Zero Equipment</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Rule Bar */}
        <div className="border-t border-x border-white/15 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-white/15">
          {stats.map((stat, idx) => (
            <div key={idx} className="p-5 sm:p-6 bg-[#070707]">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm text-neutral-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
