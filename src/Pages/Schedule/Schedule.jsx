import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaVideo, FaArrowRight } from 'react-icons/fa';

const MORNING_CLASSES = [
  {
    time: '5:00 AM – 6:00 AM',
    name: 'Early Bird HIIT & Cardio Kick',
    category: 'hiit',
    coach: 'Coach Mamta B.',
    batch: 'Batch #1',
    intensity: 'High',
    level: 'All Levels',
  },
  {
    time: '6:00 AM – 7:00 AM',
    name: 'Full Body Functional Strength',
    category: 'strength',
    coach: 'Coach Pankaj K.',
    batch: 'Batch #2',
    intensity: 'Medium–High',
    level: 'Intermediate',
  },
  {
    time: '7:00 AM – 8:00 AM',
    name: 'Morning Power Yoga & Surya Namaskar',
    category: 'yoga',
    coach: 'Coach Mamta B.',
    batch: 'Batch #3',
    intensity: 'Moderate',
    level: 'Beginner Friendly',
  },
  {
    time: '8:00 AM – 9:00 AM',
    name: 'Metabolic Fat Blast Circuit',
    category: 'hiit',
    coach: 'Coach Puja V.',
    batch: 'Batch #4',
    intensity: 'High',
    level: 'All Levels',
  },
  {
    time: '9:00 AM – 10:00 AM',
    name: 'Bolly-Bhangra Zumba Dance Fit',
    category: 'zumba',
    coach: 'Coach Sneha P.',
    batch: 'Batch #5',
    intensity: 'High Energy',
    level: 'Fun & Beginner',
  },
  {
    time: '10:30 AM – 11:30 AM',
    name: 'Postural Alignment & Gentle Yoga',
    category: 'yoga',
    coach: 'Coach Mamta B.',
    batch: 'Batch #6',
    intensity: 'Low Impact',
    level: 'Desk Workers & Seniors',
  },
];

const EVENING_CLASSES = [
  {
    time: '4:00 PM – 5:00 PM',
    name: 'Core Rebuild & Mat Pilates',
    category: 'strength',
    coach: 'Coach Puja V.',
    batch: 'Batch #7',
    intensity: 'Moderate',
    level: 'Post-Pregnancy & Beginners',
  },
  {
    time: '5:00 PM – 6:00 PM',
    name: 'Step Aerobics & Stamina Builder',
    category: 'hiit',
    coach: 'Coach Rahul M.',
    batch: 'Batch #8',
    intensity: 'Medium–High',
    level: 'All Levels',
  },
  {
    time: '6:00 PM – 7:00 PM',
    name: 'Calisthenics & Joint Strength',
    category: 'strength',
    coach: 'Coach Pankaj K.',
    batch: 'Batch #9',
    intensity: 'High',
    level: 'Intermediate',
  },
  {
    time: '7:00 PM – 8:00 PM',
    name: 'Evening High-Intensity Shred',
    category: 'hiit',
    coach: 'Coach Puja V.',
    batch: 'Batch #10',
    intensity: 'High',
    level: 'All Levels',
  },
  {
    time: '8:00 PM – 9:00 PM',
    name: 'Deep Spine Release & Yin Yoga',
    category: 'yoga',
    coach: 'Coach Mamta B.',
    batch: 'Batch #11',
    intensity: 'Restorative',
    level: 'Stress Relief & Sleep',
  },
];

const CATEGORIES = [
  { id: 'all', label: 'All Batches' },
  { id: 'yoga', label: 'Yoga & Mobility' },
  { id: 'hiit', label: 'HIIT & Fat Burn' },
  { id: 'strength', label: 'Strength & Pilates' },
  { id: 'zumba', label: 'Zumba & Dance' },
];

export default function Schedule() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filterList = (list) =>
    selectedCategory === 'all' ? list : list.filter((item) => item.category === selectedCategory);

  const morningFiltered = filterList(MORNING_CLASSES);
  const eveningFiltered = filterList(EVENING_CLASSES);

  const getBookingUrl = (className, time) => {
    const text = `Hi Fitness Mukkiyam! I want to book a class for ${className} (${time}).`;
    return `https://wa.me/918637488702?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="bg-[#070707] text-white min-h-screen">
      <section className="py-16 lg:py-20 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <p className="font-mono text-xs font-semibold text-[#FF5500]">
              LIVE SCHEDULE · MON–SUN, ALL 7 DAYS
            </p>
            <h1 className="font-display text-5xl sm:text-7xl font-extrabold text-white leading-[0.9] text-balance">
              Daily Live Class Schedule
            </h1>
            <p className="text-base text-neutral-300 leading-relaxed">
              Choose any morning or evening batch that fits your workday. Click Register on any
              session to reserve your spot via WhatsApp.
            </p>
          </div>

          <div className="bg-[#111111] border border-white/15 p-5 space-y-2 shrink-0">
            <p className="font-mono text-xs text-neutral-400">NEED HELP PICKING A BATCH?</p>
            <a
              href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20class%20with%20Fitness%20Mukkiyam."
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold text-[#FF5500] hover:text-white inline-flex items-center gap-2 transition-colors tabular-nums"
            >
              <FaWhatsapp />
              <span>WhatsApp Desk: +91 86374 88702</span>
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white text-[#070707] border-b border-black/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black/15">
            <div className="flex flex-wrap items-center border border-black/15 bg-[#F5F4F0]">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    selectedCategory === cat.id
                      ? 'bg-[#070707] text-white'
                      : 'text-neutral-700 hover:text-[#070707]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <p className="font-mono text-xs text-neutral-500 tabular-nums">
              {morningFiltered.length + eveningFiltered.length} SESSIONS LISTED
            </p>
          </div>

          {/* Morning */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#070707]">
                Morning Batches
              </h2>
              <span className="font-mono text-xs text-neutral-500 tabular-nums">
                5:00 AM – 11:30 AM IST
              </span>
            </div>

            {morningFiltered.length === 0 ? (
              <p className="py-8 text-sm text-neutral-500 border-t border-b border-black/15">
                No morning batches match this filter. Try switching to All Batches or check evening
                sessions below.
              </p>
            ) : (
              <div className="divide-y divide-black/15 border border-black/15 bg-white">
                {morningFiltered.map((item) => (
                  <div
                    key={item.batch}
                    className="p-5 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[#F5F4F0] transition-colors"
                  >
                    <div className="md:col-span-3 font-mono text-sm font-bold text-[#FF5500] tabular-nums">
                      {item.time}
                    </div>
                    <div className="md:col-span-5 space-y-0.5">
                      <h3 className="font-display text-2xl font-bold text-[#070707]">
                        {item.name}
                      </h3>
                      <p className="text-xs text-neutral-500">
                        {item.batch} · {item.coach} · {item.level}
                      </p>
                    </div>
                    <div className="md:col-span-2 font-mono text-xs text-neutral-600">
                      Intensity: <span className="font-bold text-[#070707]">{item.intensity}</span>
                    </div>
                    <div className="md:col-span-2 md:text-right">
                      <a
                        href={getBookingUrl(item.name, item.time)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#070707] hover:bg-[#FF5500] text-white text-xs font-bold transition-colors whitespace-nowrap"
                      >
                        <FaVideo className="text-[11px]" />
                        <span>Register</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Evening */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#070707]">
                Evening Batches
              </h2>
              <span className="font-mono text-xs text-neutral-500 tabular-nums">
                4:00 PM – 9:00 PM IST
              </span>
            </div>

            {eveningFiltered.length === 0 ? (
              <p className="py-8 text-sm text-neutral-500 border-t border-b border-black/15">
                No evening batches match this filter. Try switching to All Batches or check morning
                sessions above.
              </p>
            ) : (
              <div className="divide-y divide-black/15 border border-black/15 bg-white">
                {eveningFiltered.map((item) => (
                  <div
                    key={item.batch}
                    className="p-5 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[#F5F4F0] transition-colors"
                  >
                    <div className="md:col-span-3 font-mono text-sm font-bold text-[#FF5500] tabular-nums">
                      {item.time}
                    </div>
                    <div className="md:col-span-5 space-y-0.5">
                      <h3 className="font-display text-2xl font-bold text-[#070707]">
                        {item.name}
                      </h3>
                      <p className="text-xs text-neutral-500">
                        {item.batch} · {item.coach} · {item.level}
                      </p>
                    </div>
                    <div className="md:col-span-2 font-mono text-xs text-neutral-600">
                      Intensity: <span className="font-bold text-[#070707]">{item.intensity}</span>
                    </div>
                    <div className="md:col-span-2 md:text-right">
                      <a
                        href={getBookingUrl(item.name, item.time)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#070707] hover:bg-[#FF5500] text-white text-xs font-bold transition-colors whitespace-nowrap"
                      >
                        <FaVideo className="text-[11px]" />
                        <span>Register</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#070707] text-white px-4">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2 className="font-display text-4xl font-extrabold text-white">
            Not sure which batch fits your routine?
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            Book our ₹1 trial class on WhatsApp. A coach will assess your goals and assign the ideal
            starting time.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white font-bold text-sm transition-colors whitespace-nowrap"
            >
              <FaWhatsapp className="text-lg" />
              <span>Book ₹1 Trial on WhatsApp</span>
            </a>
            <Link
              to="/training-plans"
              className="inline-flex items-center gap-2 px-6 py-4 bg-transparent hover:bg-white/5 text-white border border-white/25 font-semibold text-sm transition-colors whitespace-nowrap"
            >
              <span>Inspect Weekly Training Plans</span>
              <FaArrowRight className="text-xs text-[#FF5500]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
