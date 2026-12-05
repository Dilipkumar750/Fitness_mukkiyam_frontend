import { useState } from 'react';
import { FaWhatsapp, FaFire, FaCheckCircle, FaBolt } from 'react-icons/fa';

export default function BMI() {
  const [height, setHeight] = useState('168');
  const [weight, setWeight] = useState('68');
  const [bmi, setBmi] = useState('24.1');
  const [status, setStatus] = useState('Normal Weight');
  const [recommendation, setRecommendation] = useState(
    'Power Yoga & Functional Training to maintain mobility and muscle tone.'
  );

  const calculateBMI = (h, w) => {
    if (!h || !w || h <= 0 || w <= 0) return;
    const heightInMeters = parseFloat(h) / 100;
    const val = (parseFloat(w) / (heightInMeters * heightInMeters)).toFixed(1);
    setBmi(val);

    if (val < 18.5) {
      setStatus('Underweight');
      setRecommendation(
        'Strength & Hypertrophy Training + Calorie Surplus Guidance to build lean muscle.'
      );
    } else if (val >= 18.5 && val <= 24.9) {
      setStatus('Normal Weight');
      setRecommendation(
        'Power Yoga & Functional Training to maintain mobility and muscle tone.'
      );
    } else if (val >= 25 && val <= 29.9) {
      setStatus('Overweight');
      setRecommendation(
        'Daily HIIT & Fat Blast sessions combined with 30-day calorie tracking.'
      );
    } else {
      setStatus('Obese');
      setRecommendation(
        '90-Day Transformation Program with personal dietician and low-impact live cardio.'
      );
    }
  };

  const handleHeightChange = (e) => {
    const val = e.target.value;
    setHeight(val);
    calculateBMI(val, weight);
  };

  const handleWeightChange = (e) => {
    const val = e.target.value;
    setWeight(val);
    calculateBMI(height, val);
  };

  const whatsappMessage = `Hi Fitness Mukkiyam! I calculated my BMI on your website: ${bmi} (${status}) [Height: ${height}cm, Weight: ${weight}kg]. I want to book a ₹1 trial class and get a personalized workout plan.`;
  const whatsappUrl = `https://wa.me/918637488702?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section className="py-20 bg-[#000000] text-white border-b border-[#333333]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title with Gradient */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1a1a1a] border border-[#ff6600]/40 rounded-full text-xs font-bold uppercase tracking-widest text-[#ff6600] mb-3">
            <FaBolt className="text-[#ff6600]" />
            BMI CALCULATOR • Instant Assessment
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Calculate Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6600] to-amber-300">
              BMI &amp; Health Target
            </span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto mt-3 text-sm sm:text-base">
            Enter your measurements below to calculate your Body Mass Index and receive tailored live
            class recommendations from Fitness Mukkiyam.
          </p>
        </div>

        {/* Calculator Body */}
        <div className="bg-gradient-to-b from-[#1a1a1a] to-[#111111] rounded-3xl border border-[#333333] p-6 sm:p-10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Inputs */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="height-range" className="text-xs uppercase font-extrabold text-gray-300 tracking-wider">
                  Height (cm)
                </label>
                <span className="text-sm font-bold text-[#ff6600]">{height} cm</span>
              </div>
              <input
                id="height-range"
                type="range"
                min="120"
                max="220"
                value={height}
                onChange={handleHeightChange}
                className="w-full accent-[#ff6600] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-gray-400 mt-1 font-mono">
                <span>120 cm</span>
                <span>170 cm</span>
                <span>220 cm</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="weight-range" className="text-xs uppercase font-extrabold text-gray-300 tracking-wider">
                  Weight (kg)
                </label>
                <span className="text-sm font-bold text-[#ff6600]">{weight} kg</span>
              </div>
              <input
                id="weight-range"
                type="range"
                min="35"
                max="150"
                value={weight}
                onChange={handleWeightChange}
                className="w-full accent-[#ff6600] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-gray-400 mt-1 font-mono">
                <span>35 kg</span>
                <span>90 kg</span>
                <span>150 kg</span>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-[#0a0a0a] border border-[#2a2a2a] rounded-2xl">
                <span className="text-[11px] uppercase font-bold text-gray-400 block">Avg Burn</span>
                <span className="text-xl font-black text-white flex items-center gap-1.5 mt-0.5">
                  <FaFire className="text-[#ff6600] text-sm" />
                  520 kcal
                </span>
                <span className="text-[10px] text-gray-400">/ session</span>
              </div>

              <div className="p-4 bg-[#0a0a0a] border border-[#2a2a2a] rounded-2xl">
                <span className="text-[11px] uppercase font-bold text-gray-400 block">
                  Attendance Streak
                </span>
                <span className="text-xl font-black text-emerald-400 flex items-center gap-1.5 mt-0.5">
                  <FaCheckCircle className="text-emerald-500 text-sm" />
                  Active 94%
                </span>
                <span className="text-[10px] text-gray-400">Monthly Consistency</span>
              </div>
            </div>
          </div>

          {/* Result Card */}
          <div className="lg:col-span-6 bg-[#000000] border border-[#333333] rounded-2xl p-6 sm:p-8 flex flex-col justify-between text-center relative overflow-hidden shadow-2xl">
            <div className="space-y-4">
              <span className="text-xs uppercase font-extrabold tracking-widest text-gray-400">
                Your BMI Result
              </span>

              <div className="text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-orange-100 to-[#ff6600]">
                {bmi}
              </div>

              <div>
                <span
                  className={`inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider ${
                    status === 'Normal Weight'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : status === 'Underweight'
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      : 'bg-red-500/20 text-red-400 border border-red-500/30'
                  }`}
                >
                  {status}
                </span>
              </div>

              <div className="p-3.5 bg-[#1a1a1a] rounded-xl border border-[#333333] text-xs sm:text-sm text-gray-200 text-left">
                <span className="font-bold text-[#ff6600]">💡 Recommended:</span> {recommendation}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#333333]">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] hover:from-[#e65c00] hover:to-[#cc2f00] text-white font-extrabold rounded-full shadow-lg shadow-[#ff6600]/30 transition-transform hover:scale-105 inline-flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
              >
                <FaWhatsapp className="text-xl" />
                <span>Book ₹1 Trial For My Goal</span>
              </a>

              <p className="text-[11px] text-gray-400 mt-3 italic">
                &ldquo;Members who attend 4+ live classes a week report 3x faster fat loss results.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
