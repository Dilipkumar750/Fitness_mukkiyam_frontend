import { useState } from 'react';
import { FaWhatsapp, FaClock, FaCheck } from 'react-icons/fa';

const PILLARS = [
  {
    num: '01',
    title: 'Smarter Training',
    desc: 'Real-time form correction by certified fitness coaches during live Zoom sessions. No more guessing if your squats or planks are straining your lower back.',
    metric: '100% Live Posture Check',
  },
  {
    num: '02',
    title: 'Custom Workouts',
    desc: 'Switch freely between Yoga, HIIT, Zumba, Strength Training, Pilates, and Aerobics based on your recovery, schedule, and energy each day.',
    metric: '6 Disciplines · 1 Pass',
  },
  {
    num: '03',
    title: 'Strong Community',
    desc: 'Train alongside members across India who keep you consistent. Daily attendance check-ins and coaches who notice when you miss a session.',
    metric: '94% Monthly Consistency',
  },
];

const SESSION_PREVIEWS = [
  {
    id: 'zumba',
    tab: 'Zumba Fit',
    title: 'Bolly-Bhangra Zumba Fit',
    time: '9:00 AM – 10:00 AM IST',
    coach: 'Coach Sneha P.',
    batch: 'Batch #5',
    burn: '560 kcal',
    focus: 'High-energy rhythm cardio with beginner-friendly footwork',
    streakPct: 85,
    completed: '4 of 5 Weekly Goal',
  },
  {
    id: 'hiit',
    tab: 'Fat Blast HIIT',
    title: 'Metabolic Fat Blast Circuit',
    time: '8:00 AM – 9:00 AM IST',
    coach: 'Coach Puja V.',
    batch: 'Batch #4',
    burn: '520 kcal',
    focus: 'High-metabolic bodyweight intervals for stubborn fat loss',
    streakPct: 90,
    completed: '4.5 of 5 Weekly Goal',
  },
  {
    id: 'yoga',
    tab: 'Power Yoga',
    title: 'Morning Power Yoga',
    time: '7:00 AM – 8:00 AM IST',
    coach: 'Coach Mamta B.',
    batch: 'Batch #3',
    burn: '340 kcal',
    focus: 'Spine mobility, core stability, and Surya Namaskar flow',
    streakPct: 80,
    completed: '4 of 5 Sessions Completed',
  },
];

export default function WorkoutFramework() {
  const [activePillar, setActivePillar] = useState('01');
  const [selectedSession, setSelectedSession] = useState('zumba');

  const session =
    SESSION_PREVIEWS.find((item) => item.id === selectedSession) || SESSION_PREVIEWS[0];

  return (
    <section className="py-20 lg:py-24 bg-white text-[#070707] border-b border-black/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Heading Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-black/15">
          <div className="lg:col-span-7 space-y-2">
            <p className="font-mono text-xs font-semibold text-[#FF5A00]">
              01 / Proven Workout Framework
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-[#070707] leading-[0.95] text-balance">
              Achieve your health goals in three steady habits.
            </h2>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-base text-neutral-600 leading-relaxed">
              A structured, coach-monitored system designed to build lasting consistency from your
              living room without burnout or expensive gym memberships.
            </p>
          </div>
        </div>

        {/* Broadsheet Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-black/15">
          {/* Left: Interactive Index List */}
          <div className="lg:col-span-7 divide-y divide-black/15 lg:border-r border-black/15">
            {PILLARS.map((pillar) => {
              const isSelected = activePillar === pillar.num;
              return (
                <button
                  key={pillar.num}
                  type="button"
                  onClick={() => setActivePillar(pillar.num)}
                  className={`w-full text-left py-8 px-4 sm:px-6 flex items-start gap-6 sm:gap-8 transition-colors ${
                    isSelected ? 'bg-[#F5F4F0]' : 'bg-white hover:bg-[#F5F4F0]/60'
                  }`}
                >
                  <span
                    className={`font-display text-4xl sm:text-5xl font-extrabold tabular-nums leading-none shrink-0 ${
                      isSelected ? 'text-[#FF5A00]' : 'text-neutral-300'
                    }`}
                  >
                    {pillar.num}
                  </span>
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#070707]">
                        {pillar.title}
                      </h3>
                      <span className="font-mono text-xs font-semibold text-[#FF5A00]">
                        {pillar.metric}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Inverted Obsidian Studio Monitor */}
          <div className="lg:col-span-5 bg-[#070707] text-white p-6 sm:p-8 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="font-mono text-xs text-[#FF5A00]">Live Studio Preview</p>
                <div className="grid grid-cols-3 border border-white/15 bg-[#111111]">
                  {SESSION_PREVIEWS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedSession(item.id)}
                      className={`py-2.5 px-2 text-xs font-semibold transition-colors whitespace-nowrap truncate ${
                        selectedSession === item.id
                          ? 'bg-[#FF5A00] text-white'
                          : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      {item.tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border border-white/15 bg-[#111111] p-5 space-y-4">
                <div className="flex items-center justify-between font-mono text-xs text-neutral-400 tabular-nums">
                  <span className="text-[#FF5A00] font-semibold">{session.batch}</span>
                  <span>Est. Burn: {session.burn}</span>
                </div>

                <h4 className="font-display text-3xl font-bold text-white leading-tight">
                  {session.title}
                </h4>

                <p className="text-sm text-neutral-300 leading-relaxed">{session.focus}</p>

                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-3 text-xs font-mono text-neutral-300 tabular-nums">
                  <span className="inline-flex items-center gap-1.5 text-white">
                    <FaClock className="text-[#FF5A00]" />
                    {session.time}
                  </span>
                  <span aria-hidden="true">/</span>
                  <span>{session.coach}</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono tabular-nums">
                  <span className="text-neutral-400">{session.completed}</span>
                  <span className="text-[#FF5A00] font-semibold">{session.streakPct}% Streak</span>
                </div>
                <div className="w-full h-2 bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-[#FF5A00] transition-all duration-300"
                    style={{ width: `${session.streakPct}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/15 space-y-3">
              <div className="flex items-center gap-2 text-xs text-neutral-300">
                <FaCheck className="text-[#FF5A00] shrink-0" />
                <span>Zero commute — 100% interactive live instruction from home.</span>
              </div>
              <a
                href={`https://wa.me/918637488702?text=${encodeURIComponent(
                  `Hi Fitness Mukkiyam! I want to book a ₹1 trial for ${session.title} (${session.time}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
              >
                <FaWhatsapp className="text-base" />
                <span>Book {session.tab} for ₹1</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
