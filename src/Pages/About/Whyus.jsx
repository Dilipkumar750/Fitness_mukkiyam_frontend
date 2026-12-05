import { FaShieldAlt, FaClock, FaHeartbeat, FaAppleAlt } from 'react-icons/fa';

const REASONS = [
  {
    icon: <FaShieldAlt />,
    title: 'Expert Guidance & Safety',
    description:
      'All programs prioritize injury prevention, correct biomechanics, and personalized progression.',
  },
  {
    icon: <FaHeartbeat />,
    title: 'Holistic Health Approach',
    description:
      'We blend cardiovascular endurance, strength conditioning, mobility, and mental wellness.',
  },
  {
    icon: <FaAppleAlt />,
    title: 'Tailored Nutrition Plans',
    description:
      'Get sustainable dietary blueprints designed around your lifestyle, taste, and fitness goals.',
  },
  {
    icon: <FaClock />,
    title: 'Flexible Class Schedules',
    description:
      'Early bird or night owl — choose from 11 daily morning, evening, and weekend batches.',
  },
];

export default function Whyus() {
  return (
    <section className="py-20 bg-[#070707] text-white border-b border-white/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14 space-y-2">
          <p className="font-mono text-xs font-semibold text-[#FF5500]">WHY CHOOSE US</p>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight">
            What makes <span className="text-[#FF5500]">Fitness Mukkiyam</span> different?
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            We are not just another workout stream. We are a coach-led community built to make
            fitness a sustainable daily habit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-white/15 divide-y md:divide-y-0 md:divide-x divide-white/15">
          {REASONS.map((item) => (
            <div key={item.title} className="bg-[#111111] p-7 space-y-4">
              <div className="w-10 h-10 bg-[#FF5500]/15 text-[#FF5500] flex items-center justify-center text-lg">
                {item.icon}
              </div>
              <h3 className="font-display text-2xl font-bold text-white">{item.title}</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
