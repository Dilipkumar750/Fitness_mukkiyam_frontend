import { Link } from 'react-router-dom';
import { FaCertificate, FaArrowRight } from 'react-icons/fa';

const TRAINERS = [
  {
    name: 'Karthik Raja',
    role: 'Head Strength & Conditioning Coach',
    experience: '9+ Years Experience',
    certifications: 'CSCS, ACE Certified Master Trainer',
    bio: 'Former competitive powerlifter focused on injury-free strength progression and form biomechanics.',
  },
  {
    name: 'Ananya Sharma',
    role: 'Functional & HIIT Specialist',
    experience: '6+ Years Experience',
    certifications: 'CrossFit L2, ACSM Certified',
    bio: 'Passionate about high-intensity metabolic workouts that build cardiovascular longevity and stamina.',
  },
  {
    name: 'Vignesh Kumar',
    role: 'Senior Bodybuilding & Transformation Coach',
    experience: '8+ Years Experience',
    certifications: 'ISSA Master Trainer, Sports Nutritionist',
    bio: 'Helped over 400 individuals achieve sustainable physical transformations through science-backed nutrition and progressive overload.',
  },
  {
    name: 'Pooja Sundaram',
    role: 'Yoga & Mindful Movement Instructor',
    experience: '5+ Years Experience',
    certifications: 'RYT 500 Yoga Alliance Certified',
    bio: 'Blending traditional breathwork with athletic mobility to accelerate recovery and relieve chronic back and joint stiffness.',
  },
];

export default function Trainers() {
  return (
    <div className="bg-[#070707] text-white min-h-screen">
      <section className="py-16 lg:py-20 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="font-mono text-xs font-semibold text-[#FF5500]">MEET THE COACHES</p>
          <h1 className="font-display text-5xl sm:text-7xl font-extrabold text-white leading-[0.9]">
            Certified Fitness Educators
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 max-w-2xl">
            Our trainers aren&apos;t just motivators — they are qualified fitness coaches committed
            to keeping you safe, accountable, and steadily progressing on live 2-way video.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white text-[#070707]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-black/15 divide-y md:divide-y-0 md:divide-x divide-black/15 bg-[#F5F4F0]">
            {TRAINERS.map((trainer, index) => (
              <article
                key={trainer.name}
                className="p-7 flex flex-col justify-between space-y-6 bg-white"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-[#070707] text-[#FF5500] font-display text-2xl font-extrabold flex items-center justify-center">
                      {trainer.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </div>
                    <span className="font-mono text-xs text-neutral-400 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display text-3xl font-bold text-[#070707]">
                      {trainer.name}
                    </h2>
                    <p className="text-xs font-semibold text-[#FF5500] mt-0.5">{trainer.role}</p>
                    <p className="font-mono text-xs text-neutral-500 mt-1 tabular-nums">
                      {trainer.experience}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-black/10 space-y-2.5 text-xs text-neutral-700">
                    <div className="flex items-start gap-2 font-semibold text-[#070707]">
                      <FaCertificate className="text-[#FF5500] mt-0.5 shrink-0" />
                      <span>{trainer.certifications}</span>
                    </div>
                    <p className="text-neutral-600 leading-relaxed">{trainer.bio}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-black/10">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#070707] hover:text-[#FF5500] transition-colors"
                  >
                    <span>Book a Trial Session</span>
                    <FaArrowRight className="text-[10px]" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
