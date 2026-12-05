import { Link } from 'react-router-dom';
import { FaCertificate, FaArrowRight } from 'react-icons/fa';

const TRAINERS = [
  {
    name: 'Karthik Raja',
    role: 'Head Strength & Conditioning Coach',
    experience: '9+ Years Experience',
    certifications: 'CSCS, ACE Certified Master Trainer',
    specialty: '12-Week Strength & Calisthenics Lead',
    bio: 'Former competitive powerlifter focused on injury-free strength progression, tempo control, and clean biomechanics from home.',
  },
  {
    name: 'Pankaj Kumar',
    role: 'Senior Functional & Calisthenics Coach',
    experience: '8+ Years Experience',
    certifications: 'ISSA Master Trainer, Kettlebell & Bodyweight Specialist',
    specialty: '6:00 AM & 6:00 PM Strength Batches',
    bio: 'Known for energetic morning & evening functional strength batches that build real stamina, shoulder stability, and core power.',
  },
  {
    name: 'Puja Verma',
    role: 'Metabolic HIIT & Core Pilates Specialist',
    experience: '7+ Years Experience',
    certifications: 'ACSM Certified Trainer, Pre/Postnatal Pilates',
    specialty: '8:00 AM, 4:00 PM & 7:00 PM Batches',
    bio: 'Guides members through sustainable fat-loss HIIT circuits and diastasis-safe Pilates rebuild blocks with clear posture cues.',
  },
  {
    name: 'Mamta Bhatt',
    role: 'Lead Power Yoga & Mobility Educator',
    experience: '7+ Years Experience',
    certifications: 'RYT 500 Yoga Alliance Certified',
    specialty: '5:00 AM, 7:00 AM, 10:30 AM & 8:00 PM Batches',
    bio: 'Blends traditional Hatha breathwork with athletic spinal decompression to relieve desk stiffness and improve deep sleep.',
  },
  {
    name: 'Ananya Sharma',
    role: 'Fat Loss & Sports Nutrition Strategist',
    experience: '6+ Years Experience',
    certifications: 'CrossFit L2, Clinical Sports Nutritionist',
    specialty: '8-Week Metabolic Fat Blast & Diet Plans',
    bio: 'Designs high-adherence Indian home-food nutrition routines paired with progressive interval conditioning.',
  },
  {
    name: 'Sneha Patel',
    role: 'Zumba & Rhythm Cardio Lead',
    experience: '6+ Years Experience',
    certifications: 'Licensed ZIN Instructor, Group Aerobics',
    specialty: '9:00 AM Bolly-Bhangra Zumba Fit',
    bio: 'Turns daily cardio into an uplifting 600-calorie rhythm session accessible to absolute beginners and experienced movers alike.',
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
            Our trainers aren&apos;t just motivators — they are qualified fitness programmers
            committed to keeping you safe, accountable, and steadily progressing on live 2-way
            video.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white text-[#070707]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-black/15 divide-y md:divide-y-0 md:divide-x divide-black/15 bg-[#F5F4F0]">
            {TRAINERS.map((trainer, index) => (
              <article
                key={trainer.name}
                className="p-7 flex flex-col justify-between space-y-6 bg-white border-b border-black/15"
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
                      {trainer.experience} · {trainer.specialty}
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

                <div className="pt-4 border-t border-black/10 flex items-center justify-between">
                  <Link
                    to="/schedule"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#070707] hover:text-[#FF5500] transition-colors"
                  >
                    <span>See Live Batches</span>
                    <FaArrowRight className="text-[10px]" />
                  </Link>
                  <Link
                    to="/training-plans"
                    className="font-mono text-[11px] font-semibold text-neutral-500 hover:text-[#070707]"
                  >
                    Training Plans →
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
