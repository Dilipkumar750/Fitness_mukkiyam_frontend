import { useState } from 'react';
import { FaClock, FaWhatsapp, FaVideo } from 'react-icons/fa';

export default function Schedule() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const morningClasses = [
    {
      time: '5:00 AM - 6:00 AM',
      name: 'Early Bird HIIT & Cardio Kick',
      category: 'hiit',
      coach: 'Coach Mamta B.',
      batch: 'Batch #1',
      intensity: 'High',
      level: 'All Levels',
    },
    {
      time: '6:00 AM - 7:00 AM',
      name: 'Full Body Functional Strength',
      category: 'strength',
      coach: 'Coach Pankaj K.',
      batch: 'Batch #2',
      intensity: 'Medium-High',
      level: 'Intermediate',
    },
    {
      time: '7:00 AM - 8:00 AM',
      name: 'Morning Power Yoga & Surya Namaskar',
      category: 'yoga',
      coach: 'Coach Mamta B.',
      batch: 'Batch #3',
      intensity: 'Moderate',
      level: 'Beginner Friendly',
      liveToday: true,
    },
    {
      time: '8:00 AM - 9:00 AM',
      name: 'Metabolic Fat Blast Circuit',
      category: 'hiit',
      coach: 'Coach Puja V.',
      batch: 'Batch #4',
      intensity: 'Extreme',
      level: 'All Levels',
    },
    {
      time: '9:00 AM - 10:00 AM',
      name: 'Bolly-Bhangra Zumba Dance Fit',
      category: 'zumba',
      coach: 'Coach Sneha P.',
      batch: 'Batch #5',
      intensity: 'High Energy',
      level: 'Fun & Beginner',
    },
    {
      time: '10:30 AM - 11:30 AM',
      name: 'Postural Alignment & Gentle Yoga',
      category: 'yoga',
      coach: 'Coach Mamta B.',
      batch: 'Batch #6',
      intensity: 'Low Impact',
      level: 'Desk Workers & Seniors',
    },
  ];

  const eveningClasses = [
    {
      time: '4:00 PM - 5:00 PM',
      name: 'Core Rebuild & Mat Pilates',
      category: 'strength',
      coach: 'Coach Puja V.',
      batch: 'Batch #7',
      intensity: 'Moderate',
      level: 'Post-Pregnancy & Beginners',
    },
    {
      time: '5:00 PM - 6:00 PM',
      name: 'Step Aerobics & Stamina Builder',
      category: 'hiit',
      coach: 'Coach Rahul M.',
      batch: 'Batch #8',
      intensity: 'Medium-High',
      level: 'All Levels',
    },
    {
      time: '6:00 PM - 7:00 PM',
      name: 'Calisthenics & Joint Strength',
      category: 'strength',
      coach: 'Coach Pankaj K.',
      batch: 'Batch #9',
      intensity: 'High',
      level: 'Intermediate',
    },
    {
      time: '7:00 PM - 8:00 PM',
      name: 'Evening High-Intensity Shred',
      category: 'hiit',
      coach: 'Coach Puja V.',
      batch: 'Batch #10',
      intensity: 'High',
      level: 'All Levels',
    },
    {
      time: '8:00 PM - 9:00 PM',
      name: 'Deep Spine Release & Yin Yoga',
      category: 'yoga',
      coach: 'Coach Mamta B.',
      batch: 'Batch #11',
      intensity: 'Restorative',
      level: 'Stress Relief & Sleep',
    },
  ];

  const filterList = (list) => {
    if (selectedCategory === 'all') return list;
    return list.filter((item) => item.category === selectedCategory);
  };

  const getBookingUrl = (className, time) => {
    const text = `Hi Fitness Mukkiyam! I want to book a class for ${className} (${time}).`;
    return `https://wa.me/918637488702?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="bg-[#000000] text-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Gradient */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="px-4 py-1.5 rounded-full bg-[#ff6600]/20 border border-[#ff6600]/40 text-[#ff6600] text-xs font-black uppercase tracking-widest inline-block mb-3">
            LIVE SCHEDULE • ALL 7 DAYS
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white">
            Online Live Fitness Class Schedule
          </h1>
          <p className="text-gray-300 mt-3 text-base">
            Browse our live batches below — click any class inside to register your spot with <strong>Fitness Mukkiyam</strong>.
          </p>

          <div className="mt-6 p-4 bg-gradient-to-r from-[#1a1a1a] via-[#141414] to-[#1a1a1a] rounded-2xl border border-[#333333] inline-flex flex-col sm:flex-row items-center gap-3 text-xs sm:text-sm shadow-md">
            <span>Need help booking?</span>
            <a
              href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20class%20with%20Fitness%20Mukkiyam."
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#ff6600] hover:text-white font-bold underline inline-flex items-center gap-1.5"
            >
              <FaWhatsapp className="text-emerald-400 text-base" />
              WhatsApp us (+91 86374 88702 / +91 95975 57006)
            </a>
            <span className="text-gray-400">and we&apos;ll reserve your spot in minutes.</span>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { id: 'all', label: 'All Live Batches' },
            { id: 'yoga', label: 'Yoga & Mobility' },
            { id: 'hiit', label: 'HIIT & Fat Burn' },
            { id: 'strength', label: 'Strength & Pilates' },
            { id: 'zumba', label: 'Zumba & Dance' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-[#ff6600] to-[#ff3b00] text-white shadow-lg shadow-[#ff6600]/30'
                  : 'bg-[#1a1a1a] text-gray-300 hover:bg-[#333333]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Morning Batches */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-6 border-b border-[#333333] pb-3">
            <FaClock className="text-[#ff6600] text-xl" />
            <h2 className="text-2xl font-black text-white">Morning Batches (5:00 AM – 10:30 AM)</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filterList(morningClasses).map((item, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-b from-[#1a1a1a] to-[#111111] border border-[#333333] hover:border-[#ff6600] rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 group shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[#ff6600] flex items-center gap-1.5">
                      <FaClock className="text-gray-400" />
                      {item.time}
                    </span>
                    <span className="px-2.5 py-0.5 bg-black text-gray-300 border border-[#333333] text-[10px] font-bold rounded">
                      {item.batch}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-[#ff6600] transition-colors mb-1">
                    {item.name}
                  </h3>
                  <p className="text-xs text-gray-400 mb-4">
                    Coach: <strong className="text-white">{item.coach}</strong> • {item.level}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#333333] flex items-center justify-between">
                  <span className="text-[11px] text-gray-400 font-semibold">
                    Intensity: <span className="text-white">{item.intensity}</span>
                  </span>
                  <a
                    href={getBookingUrl(item.name, item.time)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-1.5 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] hover:from-[#e65c00] hover:to-[#cc2f00] text-white text-xs font-bold rounded-full transition-colors flex items-center gap-1.5 shadow-sm"
                  >
                    <FaVideo />
                    <span>Register</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Evening Batches */}
        <div>
          <div className="flex items-center gap-3 mb-6 border-b border-[#333333] pb-3">
            <FaClock className="text-[#ff6600] text-xl" />
            <h2 className="text-2xl font-black text-white">Evening Batches (4:00 PM – 8:00 PM)</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filterList(eveningClasses).map((item, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-b from-[#1a1a1a] to-[#111111] border border-[#333333] hover:border-[#ff6600] rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 group shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[#ff6600] flex items-center gap-1.5">
                      <FaClock className="text-gray-400" />
                      {item.time}
                    </span>
                    <span className="px-2.5 py-0.5 bg-black text-gray-300 border border-[#333333] text-[10px] font-bold rounded">
                      {item.batch}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-[#ff6600] transition-colors mb-1">
                    {item.name}
                  </h3>
                  <p className="text-xs text-gray-400 mb-4">
                    Coach: <strong className="text-white">{item.coach}</strong> • {item.level}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#333333] flex items-center justify-between">
                  <span className="text-[11px] text-gray-400 font-semibold">
                    Intensity: <span className="text-white">{item.intensity}</span>
                  </span>
                  <a
                    href={getBookingUrl(item.name, item.time)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-1.5 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] hover:from-[#e65c00] hover:to-[#cc2f00] text-white text-xs font-bold rounded-full transition-colors flex items-center gap-1.5 shadow-sm"
                  >
                    <FaVideo />
                    <span>Register</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Banner with Gradient */}
        <div className="mt-16 p-8 bg-gradient-to-r from-[#ff6600] via-[#ff3b00] to-amber-500 text-black rounded-3xl text-center space-y-3 shadow-2xl">
          <h3 className="text-2xl sm:text-3xl font-black text-white">
            Not sure which batch fits your routine?
          </h3>
          <p className="text-white/95 text-sm max-w-xl mx-auto font-medium">
            Book our ₹1 trial class on WhatsApp. A coach will assess your goals and assign the ideal
            starting time.
          </p>
          <div className="pt-2">
            <a
              href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-black hover:bg-[#1a1a1a] text-white font-extrabold rounded-full text-xs sm:text-sm uppercase tracking-wider transition-colors shadow-lg"
            >
              <FaWhatsapp className="text-emerald-400 text-lg" />
              <span>Book ₹1 Trial On WhatsApp (+91 86374 88702)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
