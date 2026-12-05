import { Link } from 'react-router-dom';
import {
  FaFire,
  FaDumbbell,
  FaPrayingHands,
  FaRunning,
  FaMusic,
  FaHeartbeat,
  FaWhatsapp,
  FaCheckCircle,
  FaClock,
} from 'react-icons/fa';

export default function Trainings() {
  const programs = [
    {
      title: 'WEIGHT LOSS PROGRAM',
      tag: 'Burn 500+ Calories',
      headline: 'Exercises Focused on Fat Loss',
      desc: 'High-energy metabolic circuits and dietary guidance to burn stubborn fat, accelerate metabolism, and improve endurance.',
      icon: <FaFire className="text-red-500 text-3xl" />,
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
      title: 'STRENGTH & TONE',
      tag: 'Zero Equipment Needed',
      headline: 'Sculpt Lean Body Muscle',
      desc: 'Functional resistance and bodyweight exercises to tone muscles, strengthen joints, boost bone density, and fix posture.',
      icon: <FaDumbbell className="text-[#ff6600] text-3xl" />,
      features: [
        'Core & Lower Body Conditioning',
        'Upper Body Toning Drills',
        'Injury Prevention Protocols',
        'Calisthenics & Resistance Bands',
      ],
      intensity: 'Medium - High',
      duration: '50 Mins',
    },
    {
      title: 'YOGA & CALM',
      tag: 'Spine & Mobility Focus',
      headline: 'Deep Flexibility & Balance',
      desc: 'Hatha and Vinyasa flows designed to relieve desk stiffness, decompress spine, lower stress levels, and enhance restorative sleep.',
      icon: <FaPrayingHands className="text-emerald-500 text-3xl" />,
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
      title: 'ZUMBA & DANCE FITNESS',
      tag: 'High Energy & Fun',
      headline: 'Rhythm Cardio & Calorie Burn',
      desc: 'Electrifying dance cardio set to Latin and Bolly-Bhangra beats. Sweat away up to 600 calories while having pure fun from home.',
      icon: <FaMusic className="text-pink-500 text-3xl" />,
      features: [
        'Bolly Bhangra Fit Beats',
        'Full Body Coordination',
        'High Serotonin Boost',
        'Beginner Friendly Footwork',
      ],
      intensity: 'High Energy',
      duration: '50 Mins',
    },
    {
      title: 'PILATES & CORE REBUILD',
      tag: 'Pelvic & Spine Health',
      headline: 'Isometric Strength & Posture',
      desc: 'Target the deep transverse abdominal muscles, pelvic floor, and back support system with precision control drills.',
      icon: <FaHeartbeat className="text-[#ff6600] text-3xl" />,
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
      title: 'AEROBICS & FUNCTIONAL',
      tag: 'Stamina & Agility',
      headline: 'Cardiovascular Stamina',
      desc: 'Non-stop rhythm movement combined with bodyweight agility to elevate cardiovascular endurance and daily vitality.',
      icon: <FaRunning className="text-blue-500 text-3xl" />,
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

  return (
    <div className="bg-[#000000] text-white min-h-screen">
      {/* Header with Gradient */}
      <section className="py-20 bg-gradient-to-b from-[#1a1a1a] via-[#0d0d0d] to-[#000000] border-b border-[#333333] text-center px-4">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="px-4 py-1.5 rounded-full bg-[#ff6600]/20 border border-[#ff6600]/40 text-[#ff6600] text-xs font-black uppercase tracking-widest inline-block shadow-sm">
            OUR PROGRAMS • FITNESS MUKKIYAM
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white">
            Yoga, HIIT, Zumba, Strength Training &amp; more
          </h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
            All live, all online. High-performance classes streamed straight to your living room
            with certified coaches monitoring your posture in real time.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] hover:from-[#e65c00] hover:to-[#cc2f00] text-white font-extrabold rounded-full shadow-lg shadow-[#ff6600]/30 inline-flex items-center gap-2 text-sm uppercase tracking-wider transition-transform hover:scale-105"
            >
              <FaWhatsapp className="text-xl" />
              <span>Book ₹1 Trial Class</span>
            </a>
            <Link
              to="/schedule"
              className="px-8 py-3.5 bg-[#1a1a1a] hover:bg-[#333333] text-white font-bold rounded-full border border-gray-700 text-sm uppercase tracking-wider transition-colors"
            >
              View Class Schedule
            </Link>
          </div>
        </div>
      </section>

      {/* Program Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((prog, index) => (
            <div
              key={index}
              className="bg-gradient-to-b from-[#1a1a1a] to-[#111111] border border-[#333333] hover:border-[#ff6600]/60 rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:shadow-[#ff6600]/10"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-black border border-[#333333] flex items-center justify-center shadow-inner">
                    {prog.icon}
                  </div>
                  <span className="px-3 py-1 bg-black border border-[#333333] text-[#ff6600] text-xs font-bold rounded-full">
                    {prog.intensity}
                  </span>
                </div>

                <span className="text-xs uppercase font-extrabold text-gray-400 tracking-wider">
                  {prog.title}
                </span>
                <h3 className="text-2xl font-black text-white mt-1 mb-2">{prog.headline}</h3>
                <p className="text-xs text-[#ff6600] font-bold mb-3 flex items-center gap-1.5">
                  <FaClock />
                  <span>Duration: {prog.duration} • {prog.tag}</span>
                </p>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{prog.desc}</p>

                <ul className="space-y-2.5 border-t border-[#333333] pt-5 mb-6 text-xs text-gray-300">
                  {prog.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2">
                      <FaCheckCircle className="text-[#ff6600] mt-0.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#333333]">
                <a
                  href={`https://wa.me/918637488702?text=${encodeURIComponent(
                    `Hi Fitness Mukkiyam! I am interested in the ${prog.title} program. I want to book a ₹1 trial class.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-[#111111] hover:bg-gradient-to-r hover:from-[#ff6600] hover:to-[#ff3b00] text-white font-extrabold rounded-full text-center text-xs uppercase tracking-wider block transition-all shadow-md"
                >
                  Book ₹1 Trial Pass →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Schedule Banner with Gradient */}
      <section className="py-16 bg-gradient-to-r from-[#141414] via-[#1a1a1a] to-[#141414] border-t border-b border-[#333333] text-center px-4 shadow-xl">
        <div className="max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl font-black text-white">
            Daily Live Classes • Mon–Sun, All 7 Days
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Morning batches: 5:00 AM to 10:30 AM | Evening batches: 4:00 PM to 8:00 PM
          </p>
          <div className="pt-2">
            <Link
              to="/schedule"
              className="inline-block px-8 py-3.5 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] hover:from-[#e65c00] hover:to-[#cc2f00] text-white font-extrabold rounded-full text-sm uppercase tracking-wider transition-all shadow-lg shadow-[#ff6600]/30"
            >
              Check Live Time Slots
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
