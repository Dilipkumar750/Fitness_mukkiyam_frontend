import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaCheck, FaArrowRight } from 'react-icons/fa';
import ImageWithFallback from '../../Components/ImageWithFallback';
import { ONLINE_PROGRAMMING_PILLARS } from '../../data/programmingData';

const PROGRAMS = [
  {
    id: 'weight-loss',
    category: 'burn',
    title: 'Weight Loss Program',
    headline: 'Exercises Focused on Fat Loss',
    desc: 'High-energy metabolic circuits and dietary guidance to burn stubborn fat, accelerate metabolism, and improve daily endurance.',
    image: '/src/assets/images/program_hiit_strength_1796481094490.jpg',
    features: [
      'Tabata & Interval Conditioning',
      'EPOC Afterburn Metabolism',
      'Live Form & Heart Rate Guidance',
      'Zero Equipment Needed',
    ],
    intensity: 'High',
    duration: '45 Mins',
  },
  {
    id: 'yoga-calm',
    category: 'yoga',
    title: 'Yoga & Calm',
    headline: 'Deep Flexibility & Balance',
    desc: 'Hatha and Vinyasa flows designed to relieve desk stiffness, decompress the spine, lower stress levels, and support restorative sleep.',
    image: '/src/assets/images/program_yoga_calm_1796481094565.jpg',
    features: [
      'Spinal Decompression & Posture Alignment',
      'Pranayama Breathwork',
      'Deep Hip & Shoulder Openers',
      'Mindfulness & Stress Relief',
    ],
    intensity: 'Moderate',
    duration: '60 Mins',
  },
  {
    id: 'zumba-dance',
    category: 'cardio',
    title: 'Zumba & Dance Fitness',
    headline: 'Rhythm Cardio & Calorie Burn',
    desc: 'Electrifying dance cardio set to Latin and Bolly-Bhangra beats. Sweat away up to 600 calories while enjoying every session from home.',
    image: '/src/assets/images/program_zumba_cardio_1796481097347.jpg',
    features: [
      'Bolly-Bhangra Fit Beats',
      'Full Body Coordination',
      'High Mood & Energy Boost',
      'Beginner-Friendly Footwork',
    ],
    intensity: 'High Energy',
    duration: '50 Mins',
  },
  {
    id: 'strength-tone',
    category: 'strength',
    title: 'Strength & Tone',
    headline: 'Sculpt Lean Body Muscle',
    desc: 'Functional resistance and bodyweight exercises to tone muscles, strengthen joints, boost bone density, and fix posture.',
    features: [
      'Core & Lower Body Conditioning',
      'Upper Body Toning Drills',
      'Injury Prevention Protocols',
      'Calisthenics & Resistance Bands',
    ],
    intensity: 'Medium–High',
    duration: '50 Mins',
  },
  {
    id: 'pilates-core',
    category: 'strength',
    title: 'Pilates & Core Rebuild',
    headline: 'Isometric Strength & Posture',
    desc: 'Target the deep transverse abdominal muscles, pelvic floor, and back support system with precision control drills.',
    features: [
      'Diastasis Recti Safe Alternatives',
      'Lower Back Pain Relief',
      'Controlled Breath & Centering',
      'Pelvic Floor Restoration',
    ],
    intensity: 'Moderate',
    duration: '45 Mins',
  },
  {
    id: 'aerobics-functional',
    category: 'cardio',
    title: 'Aerobics & Functional',
    headline: 'Cardiovascular Stamina',
    desc: 'Non-stop rhythm movement combined with bodyweight agility to elevate cardiovascular endurance and daily vitality.',
    features: [
      'Cardiovascular Endurance',
      'Joint-Friendly Low Impact Modes',
      'Dynamic Warm-ups & Cooldowns',
      'Daily Functional Mobility',
    ],
    intensity: 'Medium',
    duration: '45 Mins',
  },
];

const FILTERS = [
  { id: 'all', label: 'All Programs' },
  { id: 'burn', label: 'Fat Loss & HIIT' },
  { id: 'strength', label: 'Strength & Core' },
  { id: 'yoga', label: 'Yoga & Mobility' },
  { id: 'cardio', label: 'Zumba & Aerobics' },
];

export default function Trainings() {
  const [filter, setFilter] = useState('all');

  const visiblePrograms =
    filter === 'all' ? PROGRAMS : PROGRAMS.filter((prog) => prog.category === filter);

  return (
    <div className="bg-[#070707] text-white min-h-screen">
      {/* Header */}
      <section className="py-16 lg:py-24 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-400">
            <span className="font-semibold text-[#FF5500]">OUR PROGRAMS</span>
            <span aria-hidden="true">/</span>
            <span>ALL LIVE, ALL ONLINE</span>
            <span aria-hidden="true">/</span>
            <span>MON–SUN BATCHES</span>
          </div>

          <h1 className="font-display text-5xl sm:text-7xl font-extrabold text-white leading-[0.9] max-w-4xl text-balance">
            Yoga, HIIT, Zumba, Strength Training &amp; more.
          </h1>

          <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
            High-performance live classes streamed straight to your living room with certified
            coaches correcting your posture in real time. Switch freely across any stream with one
            membership.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <a
              href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white font-bold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <FaWhatsapp className="text-lg" />
              <span>Book ₹1 Trial Class</span>
            </a>
            <Link
              to="/training-plans"
              className="px-6 py-4 bg-white text-[#070707] hover:bg-[#FF5500] hover:text-white font-bold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <span>Explore Training Plans</span>
              <FaArrowRight className="text-xs" />
            </Link>
            <Link
              to="/schedule"
              className="px-6 py-4 bg-transparent hover:bg-white/5 text-white border border-white/25 font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <span>View Class Schedule</span>
              <FaArrowRight className="text-xs text-[#FF5500]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Architectural Program Matrix (White Surface) */}
      <section className="py-16 lg:py-20 bg-white text-[#070707] border-b border-black/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-black/15 mb-10">
            <div className="flex flex-wrap items-center border border-black/15 bg-[#F5F4F0]">
              {FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    filter === item.id
                      ? 'bg-[#070707] text-white'
                      : 'text-neutral-700 hover:text-[#070707]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="font-mono text-xs text-neutral-500 tabular-nums">
              {visiblePrograms.length} / {PROGRAMS.length} TRACKS
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-black/15 divide-y md:divide-y-0 md:divide-x divide-black/15 bg-[#F5F4F0]">
            {visiblePrograms.map((prog, index) => (
              <article
                key={prog.id}
                className="flex flex-col justify-between border-b border-black/15 bg-white"
              >
                <div>
                  {prog.image && (
                    <div className="aspect-[4/3] overflow-hidden bg-[#111111] border-b border-black/15">
                      <ImageWithFallback
                        src={prog.image}
                        alt={prog.title}
                        fallbackTitle={prog.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="p-6 sm:p-7 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-neutral-500">
                      <span className="font-semibold text-[#FF5500]">
                        {String(index + 1).padStart(2, '0')} · {prog.title}
                      </span>
                      <span className="tabular-nums">
                        {prog.duration} · {prog.intensity}
                      </span>
                    </div>

                    <h2 className="font-display text-3xl font-extrabold text-[#070707]">
                      {prog.headline}
                    </h2>

                    <p className="text-sm text-neutral-600 leading-relaxed">{prog.desc}</p>

                    <ul className="space-y-2 pt-4 border-t border-black/10 text-xs sm:text-sm text-neutral-700">
                      {prog.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <FaCheck className="text-[#FF5500] mt-1 shrink-0 text-xs" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-2">
                  <a
                    href={`https://wa.me/918637488702?text=${encodeURIComponent(
                      `Hi Fitness Mukkiyam! I am interested in the ${prog.title}. I want to book a ₹1 trial class.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 bg-[#070707] hover:bg-[#FF5500] text-white font-bold text-center text-xs sm:text-sm block transition-colors whitespace-nowrap"
                  >
                    Book ₹1 Trial Pass
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Online Programming Pillars */}
      <section className="py-16 bg-[#111111] text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="font-mono text-xs font-semibold text-[#FF5500]">
                PROGRAMMING ARCHITECTURE
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                How every live stream follows progressive programming.
              </h2>
            </div>
            <Link
              to="/training-plans"
              className="text-xs sm:text-sm font-bold text-[#FF5500] hover:text-white inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Inspect 4–12 Week Training Plans</span>
              <FaArrowRight />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-white/15 divide-y md:divide-y-0 md:divide-x divide-white/15 bg-[#070707]">
            {ONLINE_PROGRAMMING_PILLARS.map((pillar) => (
              <div key={pillar.num} className="p-6 space-y-2.5">
                <span className="font-display text-3xl font-extrabold text-[#FF5500] tabular-nums block">
                  {pillar.num}
                </span>
                <h3 className="font-display text-2xl font-bold text-white">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Schedule Callout */}
      <section className="py-16 bg-[#070707] text-white text-center px-4">
        <div className="max-w-3xl mx-auto space-y-4">
          <h2 className="font-display text-4xl font-extrabold text-white">
            Daily Live Classes · Mon–Sun, All 7 Days
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base font-mono tabular-nums">
            Morning: 5:00 AM – 10:30 AM IST · Evening: 4:00 PM – 8:00 PM IST
          </p>
          <div className="pt-2">
            <Link
              to="/schedule"
              className="inline-block px-7 py-3.5 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white font-bold text-sm transition-colors whitespace-nowrap"
            >
              Check Live Time Slots
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
