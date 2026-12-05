import { Link } from 'react-router-dom';
import { FaInstagram, FaLinkedinIn, FaCertificate } from 'react-icons/fa';

export default function Trainers() {
  const trainers = [
    {
      name: 'Karthik Raja',
      role: 'Head Strength & Conditioning Coach',
      experience: '9+ Years Experience',
      certifications: 'CSCS, ACE Certified Master Trainer',
      specialty: 'Powerlifting, Hypertrophy & Athletic Rebuilding',
      bio: 'Former competitive powerlifter focused on injury-free strength progression and form biomechanics.',
    },
    {
      name: 'Ananya Sharma',
      role: 'Functional & HIIT Specialist',
      experience: '6+ Years Experience',
      certifications: 'CrossFit L2, ACSM Certified',
      specialty: 'Fat Loss, Endurance & Mobility',
      bio: 'Passionate about high-intensity metabolic workouts that build cardiovascular longevity and stamina.',
    },
    {
      name: 'Vignesh Kumar',
      role: 'Senior Bodybuilding & Transformation Coach',
      experience: '8+ Years Experience',
      certifications: 'ISSA Master Trainer, Sports Nutritionist',
      specialty: 'Body Recomposition & Macro Diet Plans',
      bio: 'Helped over 400 individuals achieve dramatic physical transformations through science-backed macros and progressive overload.',
    },
    {
      name: 'Pooja Sundaram',
      role: 'Yoga & Mindful Movement Instructor',
      experience: '5+ Years Experience',
      certifications: 'RYT 500 Yoga Alliance Certified',
      specialty: 'Ashtanga, Flexibility & Breathwork',
      bio: 'Blending traditional breathwork with athletic mobility to accelerate recovery and eliminate chronic back and joint stiffness.',
    },
  ];

  return (
    <div className="bg-gray-950 text-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-red-500">
            Meet the Masters
          </span>
          <h1 className="text-4xl sm:text-5xl font-black mt-2">
            CERTIFIED <span className="text-red-500">FITNESS COACHES</span>
          </h1>
          <p className="text-gray-400 mt-4 text-base sm:text-lg">
            Our trainers aren&apos;t just motivators — they are qualified fitness educators committed
            to keeping you safe, accountable, and steadily progressing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, idx) => (
            <div
              key={idx}
              className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden hover:border-red-500/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="p-6">
                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-red-600 to-orange-500 text-white font-black text-2xl flex items-center justify-center shadow-lg shadow-red-600/20 mb-4">
                  {trainer.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>

                <div className="text-center mb-4">
                  <h3 className="text-xl font-bold text-white">{trainer.name}</h3>
                  <p className="text-xs text-red-400 font-semibold mt-0.5">{trainer.role}</p>
                  <p className="text-xs text-gray-400 mt-1">{trainer.experience}</p>
                </div>

                <div className="border-t border-gray-800 pt-4 space-y-2 text-xs text-gray-400">
                  <div className="flex items-center gap-2 text-gray-300">
                    <FaCertificate className="text-red-500 flex-shrink-0" />
                    <span className="font-medium">{trainer.certifications}</span>
                  </div>
                  <p className="leading-relaxed pt-1">{trainer.bio}</p>
                </div>
              </div>

              <div className="p-4 bg-gray-950/60 border-t border-gray-800 flex items-center justify-between">
                <div className="flex space-x-2 text-gray-400">
                  <span className="p-2 hover:text-red-500 cursor-pointer transition-colors">
                    <FaInstagram />
                  </span>
                  <span className="p-2 hover:text-red-500 cursor-pointer transition-colors">
                    <FaLinkedinIn />
                  </span>
                </div>
                <Link
                  to="/contact"
                  className="text-xs font-bold text-red-400 hover:text-red-300 underline"
                >
                  Book 1-on-1
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

