import { Link } from 'react-router-dom';
import { FaUsers, FaVideo, FaHeartbeat, FaWhatsapp } from 'react-icons/fa';
import FAQSection from '../../Components/FAQSection';
import BrandLogo from '../../Components/BrandLogo';

export default function About() {
  const stats = [
    { value: '95%', label: 'Member Attendance Rate' },
    { value: '30,000+', label: 'Active Members Worldwide' },
    { value: '25+', label: 'Certified Coaches' },
    { value: '4.9 / 5', label: '500+ Verified Reviews' },
  ];

  const pillars = [
    {
      icon: <FaVideo />,
      title: 'Live Online Yoga Classes in India',
      desc: 'Experience authentic online live yoga classes with certified instructors. From Hatha to Power Yoga, our sessions are designed for all levels — beginner to advanced.',
    },
    {
      icon: <FaHeartbeat />,
      title: 'Online HIIT & Zumba Fitness Sessions',
      desc: 'Join high-energy live online fitness sessions including HIIT, Zumba, and Strength Training. Real-time coaching means measurable results from home.',
    },
    {
      icon: <FaUsers />,
      title: 'Community & Accountability',
      desc: 'Zero judgment, warm peer support, and mentors who check in when you miss a class. Fitness stays sustainable when you do it together.',
    },
  ];

  return (
    <div className="bg-[#070707] text-white min-h-screen">
      <section className="py-16 lg:py-24 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="space-y-5">
            <p className="font-mono text-xs font-semibold text-[#FF5A00]">
              FITNESS MUKKIYAM · ONLINE LIVE FITNESS STUDIO
            </p>
            <h1 className="font-display text-5xl sm:text-7xl font-extrabold text-white leading-[0.9] max-w-4xl text-balance">
              Redefining virtual fitness from home.
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
              At Fitness Mukkiyam, our mission is to bring the structure and discipline of a
              coach-led boutique studio directly into your living room through live 2-way interactive
              workout classes.
            </p>
          </div>
          <div className="bg-[#111111] border border-white/15 p-8 flex items-center justify-center shrink-0">
            <BrandLogo className="h-24 sm:h-28 w-auto" />
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-white/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white">
                Why Members <span className="text-[#FF5A00]">Choose Us</span>
              </h2>
              <p className="text-base text-neutral-300 leading-relaxed">
                Whether you&apos;re looking for online yoga classes to build flexibility or
                high-energy fitness classes for weight loss, Fitness Mukkiyam delivers a seamless,
                live 2-way experience that keeps you consistent every single day.
              </p>
            </div>

            <div className="grid grid-cols-2 border border-white/15 divide-x divide-y divide-white/15">
              {stats.map((stat) => (
                <div key={stat.label} className="p-6 bg-[#111111] space-y-1">
                  <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#FF5A00] tabular-nums block">
                    {stat.value}
                  </span>
                  <p className="text-xs sm:text-sm text-neutral-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#111111] border border-white/15 p-6 sm:p-8 divide-y divide-white/15">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="py-6 first:pt-0 last:pb-0 flex items-start gap-4">
                <div className="w-10 h-10 bg-[#FF5A00]/15 text-[#FF5A00] flex items-center justify-center text-base shrink-0 mt-0.5">
                  {pillar.icon}
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl font-bold text-white">{pillar.title}</h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white text-[#070707] border-b border-black/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="font-mono text-xs font-semibold text-[#FF5A00]">OUR CULTURE</p>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#070707]">
            Who Can Join?
          </h2>
          <p className="font-display text-3xl sm:text-5xl font-extrabold text-[#FF5A00]">
            &ldquo;No age limit. No judgement. Just progress.&rdquo;
          </p>
          <p className="text-neutral-600 max-w-2xl mx-auto text-base leading-relaxed">
            From beginners taking their very first squat to busy working professionals and parents
            balancing family routines, Fitness Mukkiyam adapts seamlessly to your day.
          </p>

          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-4 bg-[#FF5A00] hover:bg-[#070707] text-white font-bold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <FaWhatsapp className="text-lg" />
              <span>Book ₹1 Trial on WhatsApp</span>
            </a>
            <Link
              to="/programs"
              className="px-7 py-4 bg-[#070707] hover:bg-neutral-800 text-white font-bold text-sm transition-colors whitespace-nowrap"
            >
              Explore Our Programs
            </Link>
            <Link
              to="/blogs"
              className="px-7 py-4 bg-white border border-black/20 hover:border-[#070707] text-[#070707] font-bold text-sm transition-colors whitespace-nowrap"
            >
              Read Fitness Blogs
            </Link>
          </div>
        </div>
      </section>

      <FAQSection />
    </div>
  );
}
