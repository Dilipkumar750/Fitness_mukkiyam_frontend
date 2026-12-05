import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { HiSparkles } from 'react-icons/hi';
import { FaHeartbeat, FaUsers, FaClock, FaCheckCircle } from 'react-icons/fa';

export default function WorkoutFramework() {
  const cardsRef = useRef(null);
  const streakBarRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate progress streak bar on render
      if (streakBarRef.current) {
        gsap.fromTo(
          streakBarRef.current,
          { width: '0%' },
          {
            width: '80%',
            duration: 1.5,
            ease: 'power2.out',
            delay: 0.3,
          }
        );
      }
    }, cardsRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={cardsRef} className="py-20 bg-[#ffffff] text-[#333333] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-[#ff6600] to-orange-600">
            PROVEN WORKOUT FRAMEWORK
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-black mt-2">
            Achieve Your Health Objectives in 1-2-3
          </h2>
          <p className="text-gray-600 mt-3 text-base">
            A disciplined, coach-monitored system engineered to keep you consistent without burnout.
          </p>
        </div>

        {/* 2x2 Grid exactly as depicted in the screenshot */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* STEP 01 - Smarter Training */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-100 hover:shadow-2xl hover:border-orange-200 transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center text-xl shadow-sm">
                <HiSparkles />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-rose-500">
                STEP 01
              </span>
            </div>
            <h3 className="text-2xl font-black text-black mb-3">Smarter Training</h3>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Real-time form correction by certified fitness coaches during live Zoom sessions.
              No more guessing if your squats or planks are hurting your lower back.
            </p>
          </div>

          {/* STEP 03 - Strong Community */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-100 hover:shadow-2xl hover:border-orange-200 transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center text-xl shadow-sm">
                <FaUsers />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-500">
                STEP 03
              </span>
            </div>
            <h3 className="text-2xl font-black text-black mb-3">Strong Community</h3>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Work out alongside friendly members across India who keep you inspired.
              High-fives, daily attendance badges, and coaches who notice when you miss a day.
            </p>
          </div>

          {/* STEP 02 - Custom Workouts */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-100 hover:shadow-2xl hover:border-orange-200 transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-2xl bg-amber-50 text-[#ff6600] flex items-center justify-center text-xl shadow-sm">
                <FaHeartbeat />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#ff6600]">
                STEP 02
              </span>
            </div>
            <h3 className="text-2xl font-black text-black mb-3">Custom Workouts</h3>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Switch freely between Yoga, HIIT, Zumba, Strength Training, Pilates &amp; Aerobics
              based on your recovery, schedule, and mood each day.
            </p>
          </div>

          {/* Next Upcoming Batch Card (as shown in screenshot) */}
          <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-100 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-600">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>Next Upcoming Batch</span>
                </div>
                <span className="px-2.5 py-1 bg-rose-50 text-rose-500 font-extrabold text-[10px] rounded-full uppercase tracking-wider">
                  LIVE TODAY
                </span>
              </div>

              <div className="p-5 bg-gray-50/80 rounded-2xl border border-gray-100 flex items-center justify-between">
                <div>
                  <h4 className="text-base font-black text-black">Morning Power Yoga</h4>
                  <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                    <FaClock className="text-gray-400" />
                    <span>7:00 AM - 8:00 AM • Coach Mamta B.</span>
                  </div>
                </div>
                <span className="px-3 py-1 bg-white border border-gray-200 text-black text-xs font-bold rounded-lg shadow-sm">
                  Batch #4
                </span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-gray-600">Weekly Goal: 4 of 5 Completed</span>
                <span className="text-[#ff6600]">80% Streak 🔥</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden p-0.5">
                <div
                  ref={streakBarRef}
                  className="bg-gradient-to-r from-[#ff6600] to-amber-500 h-full rounded-full transition-all duration-500 shadow-sm"
                  style={{ width: '80%' }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom banner for framework */}
        <div className="mt-12 p-6 bg-gradient-to-r from-orange-50 via-white to-orange-50 rounded-2xl border border-orange-200/60 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3 text-sm text-gray-800">
            <FaCheckCircle className="text-[#ff6600] text-xl flex-shrink-0" />
            <span>
              <strong>Zero gym commute.</strong> Enjoy 100% interactive live instruction from your living room with <strong>Fitness Mukkiyam</strong>.
            </span>
          </div>
          <a
            href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91."
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] hover:from-[#e65c00] hover:to-[#cc2f00] text-white text-xs sm:text-sm font-extrabold uppercase rounded-full shadow-md transition-all whitespace-nowrap"
          >
            Start with ₹1 Trial →
          </a>
        </div>
      </div>
    </section>
  );
}
