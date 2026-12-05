import { useState } from 'react';
import { FaWhatsapp, FaFire, FaCheckCircle } from 'react-icons/fa';

const ZONES = [
  { id: 'Underweight', label: '< 18.5', name: 'Underweight' },
  { id: 'Normal Weight', label: '18.5 – 24.9', name: 'Normal' },
  { id: 'Overweight', label: '25.0 – 29.9', name: 'Overweight' },
  { id: 'Obese', label: '30.0+', name: 'High Focus' },
];

export default function BMI() {
  const [height, setHeight] = useState(168);
  const [weight, setWeight] = useState(68);

  const heightInMeters = height / 100;
  const bmiNum = heightInMeters > 0 ? weight / (heightInMeters * heightInMeters) : 0;
  const bmi = bmiNum.toFixed(1);

  let status = 'Normal Weight';
  let statusNote = 'Balanced Range (18.5 – 24.9)';
  let recommendation =
    'Power Yoga & Functional Training to maintain mobility, posture, and lean muscle tone.';

  if (bmiNum < 18.5) {
    status = 'Underweight';
    statusNote = 'Below 18.5 BMI threshold';
    recommendation =
      'Strength & Hypertrophy Training paired with balanced calorie-surplus guidance to build lean muscle.';
  } else if (bmiNum >= 25 && bmiNum <= 29.9) {
    status = 'Overweight';
    statusNote = 'Elevated Range (25.0 – 29.9)';
    recommendation =
      'Daily HIIT & Fat Blast circuits combined with 30-day home-meal calorie tracking.';
  } else if (bmiNum >= 30) {
    status = 'Obese';
    statusNote = 'High-Focus Range (30.0+)';
    recommendation =
      '90-Day Coach-Led Transformation with a personal dietician and joint-friendly low-impact cardio.';
  }

  const clampHeight = (val) => Math.min(220, Math.max(120, val));
  const clampWeight = (val) => Math.min(150, Math.max(35, val));

  const whatsappMessage = `Hi Fitness Mukkiyam! I calculated my BMI on your website: ${bmi} (${status}) [Height: ${height}cm, Weight: ${weight}kg]. I want to book a ₹1 trial class and get a personalized workout plan.`;
  const whatsappUrl = `https://wa.me/918637488702?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section className="py-20 lg:py-24 bg-[#F5F4F0] text-[#070707] border-b border-black/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-black/15 bg-white">
          {/* Left: Precision Input Lab */}
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-8 lg:border-r border-black/15">
            <div className="space-y-3">
              <p className="font-mono text-xs font-semibold text-[#FF5500]">
                03 / BMI &amp; Program Prescription Lab
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#070707] leading-[0.95] text-balance">
                Calculate your BMI &amp; starting track.
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Dial in your height and weight to compute your Body Mass Index and match with the
                right live Fitness Mukkiyam batch.
              </p>
            </div>

            <div className="space-y-6">
              {/* Height Control */}
              <div className="p-5 bg-[#F5F4F0] border border-black/10 space-y-3">
                <div className="flex justify-between items-center">
                  <label htmlFor="height-range" className="text-xs font-mono font-semibold text-neutral-700">
                    HEIGHT (CM)
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setHeight((h) => clampHeight(h - 1))}
                      aria-label="Decrease height"
                      className="w-8 h-8 bg-white border border-black/20 hover:bg-[#070707] hover:text-white font-mono text-sm font-bold transition-colors"
                    >
                      −
                    </button>
                    <span className="font-mono text-base font-bold text-[#FF5500] tabular-nums w-16 text-center">
                      {height} cm
                    </span>
                    <button
                      type="button"
                      onClick={() => setHeight((h) => clampHeight(h + 1))}
                      aria-label="Increase height"
                      className="w-8 h-8 bg-white border border-black/20 hover:bg-[#070707] hover:text-white font-mono text-sm font-bold transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
                <input
                  id="height-range"
                  type="range"
                  min="120"
                  max="220"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full accent-[#FF5500] cursor-pointer"
                />
              </div>

              {/* Weight Control */}
              <div className="p-5 bg-[#F5F4F0] border border-black/10 space-y-3">
                <div className="flex justify-between items-center">
                  <label htmlFor="weight-range" className="text-xs font-mono font-semibold text-neutral-700">
                    WEIGHT (KG)
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setWeight((w) => clampWeight(w - 1))}
                      aria-label="Decrease weight"
                      className="w-8 h-8 bg-white border border-black/20 hover:bg-[#070707] hover:text-white font-mono text-sm font-bold transition-colors"
                    >
                      −
                    </button>
                    <span className="font-mono text-base font-bold text-[#FF5500] tabular-nums w-16 text-center">
                      {weight} kg
                    </span>
                    <button
                      type="button"
                      onClick={() => setWeight((w) => clampWeight(w + 1))}
                      aria-label="Increase weight"
                      className="w-8 h-8 bg-white border border-black/20 hover:bg-[#070707] hover:text-white font-mono text-sm font-bold transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
                <input
                  id="weight-range"
                  type="range"
                  min="35"
                  max="150"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full accent-[#FF5500] cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 border-t border-black/15 pt-5 gap-4">
              <div>
                <span className="text-xs font-mono text-neutral-500 block">AVG SESSION BURN</span>
                <span className="font-display text-2xl font-bold text-[#070707] inline-flex items-center gap-1.5 mt-0.5 tabular-nums">
                  <FaFire className="text-[#FF5500] text-sm" />
                  520 kcal
                </span>
              </div>
              <div>
                <span className="text-xs font-mono text-neutral-500 block">ATTENDANCE STREAK</span>
                <span className="font-display text-2xl font-bold text-[#070707] inline-flex items-center gap-1.5 mt-0.5 tabular-nums">
                  <FaCheckCircle className="text-[#FF5500] text-sm" />
                  94% Active
                </span>
              </div>
            </div>
          </div>

          {/* Right: Obsidian + Signal Orange Result Sheet */}
          <div className="lg:col-span-6 bg-[#070707] text-white p-6 sm:p-10 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/15 pb-4 font-mono text-xs">
                <span className="text-neutral-400">COMPUTED BMI INDEX</span>
                <span className="text-white tabular-nums">
                  {height} CM · {weight} KG
                </span>
              </div>

              <div className="flex flex-wrap items-baseline gap-5">
                <span className="font-display text-7xl sm:text-8xl font-extrabold text-white tabular-nums leading-none">
                  {bmi}
                </span>
                <div className="space-y-1">
                  <p className="font-display text-3xl font-bold text-[#FF5500] leading-none">
                    {status}
                  </p>
                  <p className="font-mono text-xs text-neutral-400">{statusNote}</p>
                </div>
              </div>

              {/* 4-Zone Spectrum Indicator */}
              <div className="grid grid-cols-4 border border-white/15 divide-x divide-white/15 text-center">
                {ZONES.map((zone) => {
                  const active = status === zone.id;
                  return (
                    <div
                      key={zone.id}
                      className={`py-2.5 px-1 transition-colors ${
                        active ? 'bg-[#FF5500] text-white' : 'bg-[#111111] text-neutral-400'
                      }`}
                    >
                      <span className="block font-mono text-[10px] font-semibold tabular-nums">
                        {zone.label}
                      </span>
                      <span className="block text-[11px] font-semibold mt-0.5">{zone.name}</span>
                    </div>
                  );
                })}
              </div>

              <div className="p-5 bg-[#111111] border border-white/15 space-y-1.5">
                <p className="font-mono text-xs font-semibold text-[#FF5500]">
                  RECOMMENDED LIVE TRACK
                </p>
                <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
                  {recommendation}
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/15">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white font-bold inline-flex items-center justify-center gap-2 text-sm transition-colors whitespace-nowrap"
              >
                <FaWhatsapp className="text-lg" />
                <span>Book ₹1 Trial For My Goal</span>
              </a>
              <p className="text-xs text-neutral-400 text-center">
                Members attending 4+ live classes weekly achieve up to 3x steadier fat loss.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
