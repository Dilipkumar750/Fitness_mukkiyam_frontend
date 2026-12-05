import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaArrowRight, FaCheck, FaHeart } from 'react-icons/fa';
import ImageWithFallback from '../../Components/ImageWithFallback';
import FAQSection from '../../Components/FAQSection';
import {
  WEEKLY_PROGRAMMING_SPLIT,
  ONLINE_PROGRAMMING_PILLARS,
} from '../../data/programmingData';
import { useStudioData } from '../../context/useStudioData';

const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

export default function TrainingPlans() {
  const { trainingPlans } = useStudioData();
  const [selectedPlanId, setSelectedPlanId] = useState('');
  const [level, setLevel] = useState('Beginner');

  const activePlan =
    trainingPlans.find((plan) => plan.id === selectedPlanId) || trainingPlans[0];

  const planEnrollUrl = `https://wa.me/918637488702?text=${encodeURIComponent(
    `Hi Fitness Mukkiyam! I want to follow the ${activePlan.title} (${level} track) and book a ₹1 trial session.`
  )}`;

  return (
    <div className="bg-[#070707] text-white min-h-screen">
      {/* Page Hero */}
      <section className="py-16 lg:py-24 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-400">
                <span className="font-semibold text-[#FF5500]">ONLINE FITNESS PROGRAMMING</span>
                <span aria-hidden="true">/</span>
                <span>PERIODIZED MULTI-WEEK BLOCKS</span>
                <span aria-hidden="true">/</span>
                <span>ZERO EQUIPMENT REQUIRED</span>
              </div>
              <h1 className="font-display text-5xl sm:text-7xl font-extrabold text-white leading-[0.9] text-balance">
                Structured <span className="text-[#FF5500]">Training Plans</span> built for live home
                coaching.
              </h1>
              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
                Random daily workouts stall after two weeks. Every Fitness Mukkiyam track runs on
                progressive 4-to-12 week periodization — scaling tempo, rest intervals, and movement
                complexity while coaches monitor your posture live.
              </p>
            </div>

            <div className="lg:col-span-4 bg-[#111111] border border-white/15 p-6 space-y-4">
              <p className="font-mono text-xs text-[#FF5500] font-semibold">
                INCLUDED IN EVERY MEMBERSHIP
              </p>
              <ul className="space-y-2 text-xs sm:text-sm text-neutral-300">
                <li className="flex items-start gap-2">
                  <FaCheck className="text-[#FF5500] mt-1 shrink-0 text-xs" />
                  <span>Coach-assigned track based on your BMI &amp; goal</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheck className="text-[#FF5500] mt-1 shrink-0 text-xs" />
                  <span>Beginner, Intermediate &amp; Advanced scaling on live video</span>
                </li>
                <li className="flex items-start gap-2">
                  <FaCheck className="text-[#FF5500] mt-1 shrink-0 text-xs" />
                  <span>11 daily batch timings across morning &amp; evening</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Training Plan Blueprint Explorer (Bone White) */}
      <section className="py-16 lg:py-24 bg-[#F5F4F0] text-[#070707] border-b border-black/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs font-semibold text-[#FF5500]">
                01 / INTERACTIVE PROGRAMMING EXPLORER
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#070707] leading-tight">
                Inspect week-by-week blocks &amp; scaling targets.
              </h2>
            </div>

            {/* Level Scaling Toggle */}
            <div className="space-y-1.5 shrink-0">
              <p className="font-mono text-[11px] font-semibold text-neutral-600">
                ADJUST INTENSITY SCALING
              </p>
              <div className="inline-flex border border-black/20 bg-white">
                {LEVELS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setLevel(item)}
                    className={`px-4 py-2.5 text-xs font-bold transition-colors whitespace-nowrap ${
                      level === item
                        ? 'bg-[#FF5500] text-white'
                        : 'text-neutral-700 hover:text-[#070707]'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Plan Selector Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-black/15 divide-y sm:divide-y-0 sm:divide-x divide-black/15 bg-white">
            {trainingPlans.map((plan) => {
              const isSelected = plan.id === activePlan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`p-5 text-left transition-colors flex flex-col justify-between space-y-3 ${
                    isSelected
                      ? 'bg-[#070707] text-white'
                      : 'bg-white text-[#070707] hover:bg-[#EFECE6]'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-bold text-[#FF5500]">{plan.code}</span>
                    <span className={`tabular-nums ${isSelected ? 'text-neutral-300' : 'text-neutral-500'}`}>
                      {plan.duration}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-extrabold leading-tight">
                      {plan.title}
                    </h3>
                    <p
                      className={`text-xs mt-1 ${
                        isSelected ? 'text-neutral-400' : 'text-neutral-600'
                      }`}
                    >
                      {plan.goal} · {plan.frequency}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Plan Detail Matrix */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-black/15 bg-white">
            {/* Left Overview & Image */}
            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-black/15 flex flex-col justify-between">
              <div>
                <div className="aspect-[16/10] bg-[#111111] border-b border-black/15 overflow-hidden">
                  <ImageWithFallback
                    src={activePlan.image}
                    alt={activePlan.title}
                    fallbackTitle={activePlan.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 sm:p-8 space-y-5">
                  <div className="font-mono text-xs text-[#FF5500] font-semibold">
                    {activePlan.code} · {activePlan.goal.toUpperCase()}
                  </div>
                  <h3 className="font-display text-4xl font-extrabold text-[#070707] leading-none">
                    {activePlan.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{activePlan.subtitle}</p>

                  <div className="grid grid-cols-2 border border-black/15 divide-x divide-y divide-black/15 bg-[#F5F4F0] text-xs">
                    <div className="p-3.5">
                      <span className="font-mono text-[11px] text-neutral-500 block">DURATION</span>
                      <span className="font-bold text-[#070707] tabular-nums">{activePlan.duration}</span>
                    </div>
                    <div className="p-3.5">
                      <span className="font-mono text-[11px] text-neutral-500 block">CADENCE</span>
                      <span className="font-bold text-[#070707] tabular-nums">{activePlan.frequency}</span>
                    </div>
                    <div className="p-3.5">
                      <span className="font-mono text-[11px] text-neutral-500 block">SESSION</span>
                      <span className="font-bold text-[#070707] tabular-nums">
                        {activePlan.sessionLength} · {activePlan.calories}
                      </span>
                    </div>
                    <div className="p-3.5">
                      <span className="font-mono text-[11px] text-neutral-500 block">EQUIPMENT</span>
                      <span className="font-bold text-[#070707]">{activePlan.equipment}</span>
                    </div>
                  </div>

                  <div className="pt-2 space-y-1.5">
                    <p className="font-mono text-[11px] text-neutral-500 font-semibold">
                      LEAD PROGRAMMERS &amp; MATCHED LIVE BATCHES
                    </p>
                    <p className="text-xs font-semibold text-[#070707]">{activePlan.coachLead}</p>
                    <p className="font-mono text-xs text-neutral-600">
                      {activePlan.recommendedBatches.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 pt-0">
                <a
                  href={planEnrollUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 px-6 bg-[#FF5500] hover:bg-[#070707] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <FaWhatsapp className="text-base" />
                  <span>Start {activePlan.title} ({level})</span>
                </a>
              </div>
            </div>

            {/* Right: Phase Progression + 60-Min Session Structure */}
            <div className="lg:col-span-7 divide-y divide-black/15">
              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display text-3xl font-extrabold text-[#070707]">
                    Progressive Weekly Roadmap
                  </h4>
                  <span className="font-mono text-xs text-[#FF5500] font-semibold">
                    {level.toUpperCase()} WORK / REST SCALING
                  </span>
                </div>

                <div className="border border-black/15 divide-y divide-black/15">
                  {activePlan.phases.map((phase) => (
                    <div
                      key={phase.week}
                      className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-start"
                    >
                      <div className="sm:col-span-3">
                        <span className="font-mono text-xs font-bold text-[#FF5500] block tabular-nums">
                          {phase.week}
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#070707] tabular-nums">
                          {phase.workRest[level]}
                        </span>
                      </div>
                      <div className="sm:col-span-9 space-y-1">
                        <h5 className="font-bold text-sm text-[#070707]">{phase.focus}</h5>
                        <p className="text-xs text-neutral-600 leading-relaxed">{phase.target}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-5 bg-[#FAFAFA]">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#FF5500]">
                    INSIDE A SINGLE LIVE CLASS
                  </p>
                  <h4 className="font-display text-3xl font-extrabold text-[#070707] mt-0.5">
                    Minute-by-Minute Session Architecture
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 border border-black/15 divide-y sm:divide-y-0 divide-x divide-black/15 bg-white">
                  {activePlan.sampleBlocks.map((item) => (
                    <div key={item.time} className="p-4 space-y-1.5 border-b border-black/15">
                      <span className="font-mono text-xs font-bold text-[#FF5500] tabular-nums block">
                        {item.time}
                      </span>
                      <h5 className="font-bold text-sm text-[#070707]">{item.block}</h5>
                      <p className="text-xs text-neutral-600 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Periodization Calendar Matrix (Obsidian) */}
      <section className="py-16 lg:py-24 bg-[#070707] text-white border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs font-semibold text-[#FF5500]">
                02 / 7-DAY STUDIO PERIODIZATION
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight">
                Balanced weekly programming so you never overtrain.
              </h2>
            </div>
            <Link
              to="/schedule"
              className="text-sm font-semibold text-white hover:text-[#FF5500] inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Match with live batch times</span>
              <FaArrowRight className="text-xs text-[#FF5500]" />
            </Link>
          </div>

          <div className="border border-white/15 overflow-x-auto bg-[#0E0E0E]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#141414] border-b border-white/15 font-mono text-xs text-[#FF5500]">
                <tr>
                  <th className="py-4 px-5 font-semibold">DAY</th>
                  <th className="py-4 px-5 font-semibold">TRAINING FOCUS</th>
                  <th className="py-4 px-5 font-semibold">MORNING TRACK</th>
                  <th className="py-4 px-5 font-semibold">EVENING TRACK</th>
                  <th className="py-4 px-5 font-semibold">EFFORT (RPE)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/15">
                {WEEKLY_PROGRAMMING_SPLIT.map((row) => (
                  <tr key={row.day} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-4 px-5 font-display text-xl font-bold text-white whitespace-nowrap">
                      {row.day}
                    </td>
                    <td className="py-4 px-5">
                      <span className="font-semibold text-white block">{row.focus}</span>
                      <span className="font-mono text-[11px] text-neutral-400">
                        {row.energySystem}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-neutral-300">{row.morningTrack}</td>
                    <td className="py-4 px-5 text-neutral-300">{row.eveningTrack}</td>
                    <td className="py-4 px-5 font-mono font-semibold text-[#FF5500] tabular-nums whitespace-nowrap">
                      {row.rpe}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Online Coaching System Pillars */}
      <section className="py-16 lg:py-20 bg-white text-[#070707] border-b border-black/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold text-[#FF5500]">
              03 / HOW ONLINE PROGRAMMING WORKS
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#070707]">
              Engineered for living rooms, not commercial gym machines.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-black/15 divide-y md:divide-y-0 md:divide-x divide-black/15 bg-[#F5F4F0]">
            {ONLINE_PROGRAMMING_PILLARS.map((pillar) => (
              <div key={pillar.num} className="p-7 space-y-3 bg-white">
                <span className="font-display text-4xl font-extrabold text-[#FF5500] tabular-nums block">
                  {pillar.num}
                </span>
                <h3 className="font-display text-2xl font-bold text-[#070707]">{pillar.title}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{pillar.detail}</p>
              </div>
            ))}
          </div>

          {/* Community Access Fund Prompt */}
          <div className="bg-[#070707] text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <p className="font-mono text-xs font-semibold text-[#FF5500]">
                FITNESS MUKKIYAM COMMUNITY ACCESS FUND
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                Sponsor a training plan for a student or senior citizen.
              </h3>
              <p className="text-sm text-neutral-300">
                Every contribution directly funds free live interactive memberships for deserving
                community participants.
              </p>
            </div>
            <Link
              to="/donate"
              className="px-7 py-4 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white font-bold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <FaHeart className="text-xs" />
              <span>Donate to Sponsor a Plan</span>
            </Link>
          </div>
        </div>
      </section>

      <FAQSection />
    </div>
  );
}
