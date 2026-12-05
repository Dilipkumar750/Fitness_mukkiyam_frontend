import { FaStar, FaWhatsapp } from 'react-icons/fa';

const REVIEWS = [
  {
    name: 'Mandeep Kaur',
    city: 'Chandigarh',
    time: '6 days ago',
    rating: 5,
    text: 'I truly enjoy doing my sessions with Fitness Mukkiyam. The coaches are well versed with their art.',
  },
  {
    name: 'Shwetha Farsinavis',
    city: 'Bengaluru',
    time: '1 month ago',
    rating: 5,
    text: 'Losing weight and staying fit is almost everyone’s dream and mine too. How to lose weight with home made food and daily exercise is what Fitness Mukkiyam teaches us... Thank you Fitness Mukkiyam Team.',
  },
  {
    name: 'Haritha Mandavilli',
    city: 'Hyderabad',
    time: '1 month ago',
    rating: 5,
    text: "Fitness Mukkiyam offers a wide range of workout options that cater to different fitness levels and interests. The variety keeps my routine fresh and engaging, and I've noticed significant improvements in my strength.",
  },
  {
    name: 'Tanya Maheshwari',
    city: 'Delhi',
    time: '4 days ago',
    rating: 5,
    text: "Pankaj Sir's classes and Puja Ma'am are very effective.",
  },
  {
    name: 'Harsha Swami',
    city: 'Mumbai',
    time: '1 month ago',
    rating: 5,
    text: "Dear Sir I'm an old member of Fitness Mukkiyam team. Just wanted to say a huge thank you for the amazing fitness class! I'm loving the energy and vibe, and I'm really feeling the burn (in a good way!).",
  },
  {
    name: 'Ritika Sharma',
    city: 'Jaipur',
    time: '1 month ago',
    rating: 5,
    text: 'Fitness Mukkiyam offers a wonderful yoga experience. The classes are well-structured, calm, and suitable for all levels. The instructors are knowledgeable and helpful, making every session enjoyable.',
  },
  {
    name: 'Jyoti Yadav',
    city: 'Lucknow',
    time: '2 months ago',
    rating: 5,
    text: "It's a very amazing online fitness studio where housewives especially can do exercises at home without going to a gym. Instructors are very helpful and my overall experience with Fitness Mukkiyam is very nice.",
  },
  {
    name: 'Raja Sahani',
    city: 'Kolkata',
    time: '2 months ago',
    rating: 5,
    text: 'Amazing experience with them. Gained 5kg healthy weight in 40 days—their diet plan is also much better compared to physical gym trainers.',
  },
  {
    name: 'Priya Nair',
    city: 'Kochi',
    time: '3 weeks ago',
    rating: 5,
    text: 'Excellent online live fitness classes. Highly professional coaches and very engaging sessions.',
  },
  {
    name: 'Rahul Singh',
    city: 'Pune',
    time: '2 weeks ago',
    rating: 5,
    text: 'Fitness Mukkiyam is an amazing online fitness studio, especially for people who want to stay fit and exercise at home without going to the gym. The instructors are very supportive and helpful.',
  },
];

export default function Testimonials() {
  return (
    <div className="bg-[#070707] text-white min-h-screen">
      <section className="py-16 lg:py-20 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
            <span className="font-semibold text-[#FF5500]">GOOGLE VERIFIED · 4.9 / 5.0</span>
            <span aria-hidden="true">/</span>
            <span className="inline-flex items-center gap-0.5 text-[#FF5500]">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-[11px]" />
              ))}
            </span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-extrabold text-white leading-[0.9]">
            What Our Clients Say
          </h1>
          <p className="text-base text-neutral-300 max-w-2xl">
            Over 30,000 active members and 500+ verified 5-star reviews across India and abroad
            with Fitness Mukkiyam.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F5F4F0] text-[#070707] border-b border-black/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-black/15 divide-y md:divide-y-0 md:divide-x divide-black/15 bg-white">
            {REVIEWS.map((rev, idx) => (
              <article
                key={idx}
                className="p-7 flex flex-col justify-between space-y-6 border-b border-black/15"
              >
                <div className="space-y-3">
                  <div className="flex text-[#FF5500] text-xs gap-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>

                <div className="border-t border-black/10 pt-4 flex items-center justify-between text-xs">
                  <span className="font-bold text-[#070707]">{rev.name}</span>
                  <span className="font-mono text-neutral-500">
                    {rev.city} · {rev.time}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#070707] text-white px-4">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2 className="font-display text-4xl font-extrabold text-white">
            Ready to write your own transformation story?
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            Experience our interactive 2-way live video class at just ₹1.
          </p>
          <div className="pt-2">
            <a
              href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white font-bold text-sm transition-colors whitespace-nowrap"
            >
              <FaWhatsapp className="text-lg" />
              <span>Book ₹1 Trial on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
