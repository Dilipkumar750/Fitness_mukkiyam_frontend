import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { FaWhatsapp, FaStar, FaVideo, FaFire, FaCalendarAlt, FaBolt, FaDumbbell } from 'react-icons/fa';
import FitnessLiveStreamVisualizer from '../../Components/FitnessLiveStreamVisualizer';

/* animated counter hook */
function useCountUp(target, duration = 2200, start = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
      else setValue(target);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return value;
}

export default function Hero() {
  const heroRef      = useRef(null);
  const badgeRef     = useRef(null);
  const word1Ref     = useRef(null);
  const word2Ref     = useRef(null);
  const word3Ref     = useRef(null);
  const subtextRef   = useRef(null);
  const ctaRef       = useRef(null);
  const liveRef      = useRef(null);
  const statsRef     = useRef(null);
  const orb1Ref      = useRef(null);
  const orb2Ref      = useRef(null);
  const orb3Ref      = useRef(null);
  const lineRef      = useRef(null);

  const [statsVisible, setStatsVisible] = useState(false);
  const membersCount  = useCountUp(30000, 2500, statsVisible);
  const reviewCount   = useCountUp(500,   2000, statsVisible);
  const coachCount    = useCountUp(25,    1800, statsVisible);
  const kcalCount     = useCountUp(520,   2200, statsVisible);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Orb floating loops ── */
      gsap.to(orb1Ref.current, { y: -28, x: 14, scale: 1.15, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.to(orb2Ref.current, { y: 20,  x: -10, scale: 0.9, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.5 });
      gsap.to(orb3Ref.current, { y: -15, x: 20, scale: 1.2, duration: 5, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 3 });

      /* ── Orange scan line across hero ── */
      if (lineRef.current) {
        gsap.fromTo(lineRef.current,
          { top: '-2%', opacity: 0.8 },
          { top: '102%', opacity: 0, duration: 3.5, repeat: -1, ease: 'none', delay: 1 }
        );
      }

      /* ── Main entrance timeline ── */
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from(badgeRef.current, { y: -30, opacity: 0, duration: 0.6 })
        // Headline words fly in one by one
        .from(word1Ref.current, { y: 60, opacity: 0, skewY: 4, duration: 0.7 }, '-=0.2')
        .from(word2Ref.current, { y: 80, opacity: 0, skewY: 6, duration: 0.75, ease: 'back.out(1.4)' }, '-=0.45')
        .from(word3Ref.current, { y: 60, opacity: 0, skewY: 4, duration: 0.7 }, '-=0.5')
        // Subtext
        .from(subtextRef.current, { y: 25, opacity: 0, duration: 0.65 }, '-=0.3')
        // CTA buttons with scale bounce
        .from(ctaRef.current?.children ? Array.from(ctaRef.current.children) : [], {
          y: 20, opacity: 0, scale: 0.88, duration: 0.6, stagger: 0.12, ease: 'back.out(1.6)',
        }, '-=0.4')
        // Live strip
        .from(liveRef.current, { y: 20, opacity: 0, duration: 0.6 }, '-=0.3')
        // Stats
        .from(statsRef.current?.children ? Array.from(statsRef.current.children) : [], {
          y: 30, opacity: 0, scale: 0.9, duration: 0.55, stagger: 0.12, ease: 'back.out(1.4)',
          onComplete: () => setStatsVisible(true),
        }, '-=0.2');

      /* ── CTA pulse loop ── */
      if (ctaRef.current?.children?.[0]) {
        gsap.to(ctaRef.current.children[0], {
          boxShadow: '0 0 40px rgba(255,102,0,0.9), 0 0 70px rgba(255,59,0,0.4)',
          duration: 1.4, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2,
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#000000] text-white py-14 lg:py-20 border-b border-[#2a2a2a] scan-line section-texture"
    >
      {/* ── Animated background gradient orbs ── */}
      <div
        ref={orb1Ref}
        className="absolute top-[-60px] right-[-40px] w-[480px] h-[480px] rounded-full blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,102,0,0.22) 0%, rgba(255,59,0,0.08) 60%, transparent 100%)' }}
      />
      <div
        ref={orb2Ref}
        className="absolute bottom-[-40px] left-[-60px] w-[400px] h-[400px] rounded-full blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,102,0,0.15) 0%, rgba(255,133,51,0.06) 60%, transparent 100%)' }}
      />
      <div
        ref={orb3Ref}
        className="absolute top-[40%] left-[40%] w-[260px] h-[260px] rounded-full blur-2xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,102,0,0.10) 0%, transparent 70%)' }}
      />

      {/* ── GSAP scan line element ── */}
      <div
        ref={lineRef}
        className="absolute left-0 w-full h-[2px] pointer-events-none z-10"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(255,102,0,0.9), rgba(255,133,51,0.6), transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ── Top badges ── */}
        <div ref={badgeRef} className="flex flex-wrap items-center gap-3 mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#ff6600]/60 bg-[#0d0d0d] text-white text-xs font-bold uppercase tracking-widest shadow-lg shadow-[#ff6600]/10">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff6600] animate-pulse orange-pulse" />
            DAILY MOVEMENT • REAL PROGRESS
          </div>
          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1a0500]/80 text-orange-300 border border-[#ff6600]/30 text-xs font-bold tracking-wider">
            <FaVideo className="text-[#ff6600] text-sm" />
            Live 2-Way Interactive Sessions
          </div>
          <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0a0a0a] border border-[#333] text-gray-400 text-xs font-semibold">
            <FaBolt className="text-yellow-400 text-xs" />
            7 Days A Week
          </div>
        </div>

        {/* ── Main Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/* ── Left: Headline + CTA ── */}
          <div className="lg:col-span-7 space-y-7 text-left">

            {/* KINETIC HEADLINE */}
            <div className="space-y-1">
              <div
                ref={word1Ref}
                className="font-display-gym text-[72px] sm:text-[96px] lg:text-[108px] leading-[0.9] text-white uppercase"
              >
                Move to
              </div>
              <div
                ref={word2Ref}
                className="font-display-gym text-[72px] sm:text-[100px] lg:text-[120px] leading-[0.88] uppercase shimmer-text"
              >
                TRANSFORM
              </div>
              <div
                ref={word3Ref}
                className="font-display-gym text-[60px] sm:text-[80px] lg:text-[96px] leading-[0.92] text-gray-300 uppercase"
              >
                Your Health
              </div>
            </div>

            <p
              ref={subtextRef}
              className="text-base sm:text-lg text-gray-300 max-w-2xl leading-relaxed font-body"
            >
              Welcome to{' '}
              <strong className="text-white font-gym-heading text-lg uppercase tracking-wide">Fitness Mukkiyam</strong>.
              Daily live interactive workouts designed for real Indian routines.
              Zero gym commute — certified coaches correcting your form through live 2-way video.
            </p>

            {/* CTAs */}
            <div ref={ctaRef} className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-orange-animate inline-flex items-center gap-3 px-8 py-4 text-white font-gym-heading text-base uppercase tracking-wider rounded-full shadow-2xl"
              >
                <FaWhatsapp className="text-xl" />
                <span>Book ₹1 Trial Class</span>
              </a>

              <Link
                to="/programs"
                className="px-8 py-4 bg-[#111111] hover:bg-[#1f1f1f] text-white font-gym-heading text-base uppercase tracking-wider rounded-full border border-[#444] transition-all duration-300 hover:border-[#ff6600]/60 hover:shadow-lg hover:shadow-[#ff6600]/10 card-lift"
              >
                Explore Programs
              </Link>
            </div>

            {/* Live Schedule Strip */}
            <div
              ref={liveRef}
              className="p-5 rounded-2xl border border-[#2a2a2a] bg-gradient-to-r from-[#111] via-[#0d0d0d] to-[#111] grid grid-cols-1 sm:grid-cols-2 gap-5 shadow-xl"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#ff6600]/15 border border-[#ff6600]/30 flex items-center justify-center flex-shrink-0">
                  <FaCalendarAlt className="text-[#ff6600] text-sm" />
                </div>
                <div>
                  <span className="font-gym-heading text-white text-sm block uppercase">Mon–Sun, All 7 Days Live</span>
                  <span className="text-gray-400 text-xs mt-0.5 block">5:00 AM – 10:30 AM &amp; 4:00 PM – 8:00 PM</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#ff6600]/15 border border-[#ff6600]/30 flex items-center justify-center flex-shrink-0">
                  <FaFire className="text-[#ff6600] text-sm" />
                </div>
                <div>
                  <span className="font-gym-heading text-white text-sm block uppercase">HIIT &amp; 500+ Calorie Burn</span>
                  <span className="text-gray-400 text-xs mt-0.5 block">30–45 min high-metabolic afterburn sessions</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right: Animated HUD ── */}
          <div className="lg:col-span-5 flex justify-center float-anim">
            <FitnessLiveStreamVisualizer />
          </div>
        </div>

        {/* ── Stats Strip ── */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-16 pt-10 border-t border-[#1f1f1f]"
        >
          {/* Members */}
          <div className="text-center p-5 rounded-2xl bg-[#0d0d0d] border border-[#1f1f1f] card-lift group">
            <p className="font-display-gym text-4xl sm:text-5xl text-orange-gradient-animated">
              {statsVisible ? membersCount.toLocaleString() : '0'}+
            </p>
            <p className="text-xs text-gray-400 mt-2 uppercase tracking-wider font-gym-heading">Active Members Worldwide</p>
            <div className="mt-2 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-[#ff6600] to-transparent transition-all duration-500 mx-auto rounded-full" />
          </div>

          {/* Rating */}
          <div className="text-center p-5 rounded-2xl bg-[#0d0d0d] border border-[#1f1f1f] card-lift group">
            <div className="flex items-center justify-center gap-1.5">
              <span className="font-display-gym text-4xl sm:text-5xl text-[#ff6600] gym-text-glow">
                {statsVisible ? '4.9' : '0.0'}
              </span>
              <FaStar className="text-yellow-400 text-2xl" />
            </div>
            <p className="text-xs text-gray-400 mt-2 uppercase tracking-wider font-gym-heading">{reviewCount}+ Verified Reviews</p>
            <div className="mt-2 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-[#ff6600] to-transparent transition-all duration-500 mx-auto rounded-full" />
          </div>

          {/* Coaches */}
          <div className="text-center p-5 rounded-2xl bg-[#0d0d0d] border border-[#1f1f1f] card-lift group">
            <p className="font-display-gym text-4xl sm:text-5xl text-orange-gradient-animated">
              {statsVisible ? coachCount : '0'}+
            </p>
            <p className="text-xs text-gray-400 mt-2 uppercase tracking-wider font-gym-heading">Certified Coaches</p>
            <div className="mt-2 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-[#ff6600] to-transparent transition-all duration-500 mx-auto rounded-full" />
          </div>

          {/* Avg Burn */}
          <div className="text-center p-5 rounded-2xl bg-[#0d0d0d] border border-[#1f1f1f] card-lift group relative overflow-hidden">
            <div className="absolute inset-0 animated-gradient-bg opacity-[0.07] rounded-2xl" />
            <p className="font-display-gym text-4xl sm:text-5xl text-[#ff6600] relative">
              {statsVisible ? kcalCount : '0'}
            </p>
            <p className="text-xs text-gray-400 mt-2 uppercase tracking-wider font-gym-heading relative">kcal / Session</p>
            <div className="mt-2 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-[#ff6600] to-transparent transition-all duration-500 mx-auto rounded-full" />
          </div>
        </div>

        {/* ── Bottom trust tagline ── */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-gray-500 font-gym-heading uppercase tracking-widest border-t border-[#1a1a1a] pt-6">
          <span className="flex items-center gap-2"><FaDumbbell className="text-[#ff6600]" /> Real Coaches. Real Results.</span>
          <span className="text-[#333]">|</span>
          <span className="flex items-center gap-2"><FaFire className="text-[#ff6600]" /> Fat Burn Guaranteed</span>
          <span className="text-[#333]">|</span>
          <span className="flex items-center gap-2"><FaBolt className="text-yellow-400" /> Zero Equipment Needed</span>
        </div>
      </div>
    </section>
  );
}
