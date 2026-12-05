import { useState } from 'react';
import { FaPlus, FaMinus } from 'react-icons/fa';

const FAQS = [
  {
    q: 'Who can join Fitness Mukkiyam?',
    a: 'Fitness Mukkiyam welcomes everyone—beginners, working professionals, college students, homemakers, and seniors. Our certified trainers provide real-time modifications for all fitness levels. No age limit, no judgement, just progress.',
  },
  {
    q: 'Do I need prior gym or workout experience?',
    a: 'Not at all! Over 70% of our members started with zero workout experience. Our coaches specialize in progressive training, teaching basic mechanics and safe posture from day one.',
  },
  {
    q: 'What programs do you offer?',
    a: 'We offer interactive live online sessions in Yoga (Hatha & Power Yoga), HIIT & Fat Burn, Zumba, Strength & Resistance Training, Pilates, and Aerobics—all accessible with a single subscription.',
  },
  {
    q: 'Is diet or nutrition guidance included?',
    a: 'Yes, our Transformation and Premium plans include personalized diet plans designed by clinical nutritionists around real, home-cooked food. We do not push crash diets, artificial pills, or expensive meal replacements.',
  },
  {
    q: 'How many days a week should I work out?',
    a: 'We recommend 4 to 5 sessions per week for optimal cardiovascular health and sustainable fat loss. Our schedule runs all 7 days with flexible pause facilities so you never fall behind.',
  },
  {
    q: 'Are your programs suitable for weight loss?',
    a: 'Absolutely! Our members lose an average of 3 to 5 kg per month sustainably through a combination of high-metabolic calorie burn workouts and balanced deficit nutrition.',
  },
  {
    q: 'What are your batch timings?',
    a: 'We offer batches all 7 days a week: Morning batches run at 5:00 AM, 6:00 AM, 7:00 AM, 8:00 AM, 9:00 AM, and 10:30 AM. Evening batches run at 4:00 PM, 5:00 PM, 6:00 PM, 7:00 PM, and 8:00 PM.',
  },
  {
    q: 'Do you offer group classes?',
    a: 'Yes! All classes are live 2-way interactive group sessions on Zoom. You work out alongside encouraging peers across India, and our coaches observe each attendee to provide instant form corrections.',
  },
  {
    q: 'Is yoga suitable for beginners?',
    a: 'Yes, our certified yoga gurus offer beginner-friendly variations, props guidance, and breath alignment so anyone can build flexibility, core stability, and back pain relief comfortably.',
  },
  {
    q: 'What if I have an injury or medical condition?',
    a: 'During your initial onboarding assessment, you will share any past medical history, slip disc, knee pain, or PCOS/thyroid conditions. Our coaches provide low-impact alternatives during every live session.',
  },
  {
    q: 'Do you offer trial classes?',
    a: 'Yes! You can book a full 60-minute interactive live trial class for just ₹1 directly on WhatsApp (+91 86374 88702).',
  },
  {
    q: 'How can I join Fitness Mukkiyam?',
    a: 'Simply select your preferred plan on our Pricing page or message us on WhatsApp (+91 86374 88702 / +91 95975 57006) or email nknandhu.fitness@gmail.com. We will set up your trial or membership within minutes.',
  },
  {
    q: 'Where is Fitness Mukkiyam located?',
    a: 'Fitness Mukkiyam is a 100% virtual online fitness studio serving 30,000+ members across India, USA, UK, UAE, and worldwide from the comfort of their homes.',
  },
  {
    q: 'What makes Fitness Mukkiyam different?',
    a: 'Unlike pre-recorded fitness apps or unattended gyms, Fitness Mukkiyam features real-time 2-way live video instruction where coaches actively correct your form, monitor attendance, and keep you accountable every single day.',
  },
  {
    q: 'Are structured multi-week training plans included?',
    a: 'Yes! Every member follows a periodized 4-week, 6-week, 8-week, or 12-week Training Plan tailored to Beginner, Intermediate, or Advanced scaling—ensuring steady fat loss, strength progression, and zero workout plateaus.',
  },
  {
    q: 'How does the Community Access Fund Donate program work?',
    a: 'Anyone can sponsor a student, senior citizen (60+), or postnatal mother through our Donate page starting at ₹299. 100% of contributed funds go directly into subsidizing live class memberships.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="py-20 lg:py-24 bg-white text-[#070707] border-b border-black/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-xs font-semibold text-[#FF5500]">
              FAQ / Studio Handbook
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#070707] leading-[0.95] text-balance">
              Questions answered before your first rep.
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Everything you need to know about live classes, home-food nutrition, pause days, and
              getting started at ₹1.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-black/15 border-t border-b border-black/15">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={index}>
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 hover:text-[#FF5500] transition-colors"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-[#FF5500] tabular-nums shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-base sm:text-lg font-semibold text-[#070707]">
                        {faq.q}
                      </span>
                    </span>
                    <span className="text-xs text-neutral-600 shrink-0">
                      {isOpen ? <FaMinus /> : <FaPlus />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-5 pl-8 pr-6 text-sm sm:text-base text-neutral-600 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
