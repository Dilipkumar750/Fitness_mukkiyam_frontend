import { useState } from 'react';
import { FaChevronDown, FaChevronUp, FaQuestionCircle } from 'react-icons/fa';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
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
  ];

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 bg-[#ffffff] text-[#333333] border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#ff6600]">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-black mt-2">
            Got Questions? We&apos;ve Got Answers
          </h2>
          <p className="text-gray-600 mt-2 text-sm sm:text-base">
            Everything you need to know about <strong>Fitness Mukkiyam</strong>&apos;s online fitness classes, pricing,
            and membership.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border border-gray-200 rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  className="w-full p-5 text-left font-bold text-black flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
                >
                  <span className="text-base sm:text-lg flex items-center gap-3">
                    <FaQuestionCircle className="text-[#ff6600] text-lg flex-shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  <span className="text-gray-400 text-sm">
                    {isOpen ? <FaChevronUp /> : <FaChevronDown />}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm sm:text-base text-gray-600 leading-relaxed border-t border-gray-100 pt-3 bg-gray-50/50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
