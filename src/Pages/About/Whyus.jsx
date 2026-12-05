import { FaShieldAlt, FaClock, FaHeartbeat, FaAppleAlt } from 'react-icons/fa';

export default function Whyus() {
  const reasons = [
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
        'Early bird or night owl — choose from dozens of morning, evening, and weekend batches.',
    },
  ];

  return (
    <section className="py-20 bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-red-500">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mt-2">
            WHAT MAKES <span className="text-red-500">FITNESS MUKKIYAM</span> DIFFERENT?
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mt-3 text-sm sm:text-base">
            We are not just another gym. We are a community committed to making fitness an accessible,
            empowering daily lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((item, idx) => (
            <div
              key={idx}
              className="bg-gray-900/80 p-8 rounded-2xl border border-gray-800 hover:border-red-500/50 hover:bg-gray-900 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-red-600/10 text-red-500 flex items-center justify-center text-2xl mb-6 group-hover:bg-red-600 group-hover:text-white transition-colors">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

