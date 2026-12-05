import { FaStar, FaQuoteLeft, FaWhatsapp } from 'react-icons/fa';

export default function Testimonials() {
  const reviews = [
    {
      initial: 'M',
      name: 'Mandeep Kaur',
      city: 'Chandigarh',
      time: '6 days ago',
      rating: 5,
      text: 'I truly enjoy doing my sessions with Fitness Mukkiyam. The coaches are well versed with their art.',
    },
    {
      initial: 'S',
      name: 'Shwetha Farsinavis',
      city: 'Bengaluru',
      time: '1 month ago',
      rating: 5,
      text: 'Losing weight and staying fit is almost everyone\'s dream and mine too. How to lose weight with home made food and daily exercise is what Fitness Mukkiyam teaches us... Thank you Fitness Mukkiyam Team.',
    },
    {
      initial: 'H',
      name: 'Haritha Mandavilli',
      city: 'Hyderabad',
      time: '1 month ago',
      rating: 5,
      text: 'Fitness Mukkiyam offers a wide range of workout options that cater to different fitness levels and interests. The variety keeps my routine fresh and engaging, and I\'ve noticed significant improvements in my strength.',
    },
    {
      initial: 'T',
      name: 'Tanya Maheshwari',
      city: 'Delhi',
      time: '4 days ago',
      rating: 5,
      text: 'Pankaj Sir\'s Classes and Puja Ma\'am very effective.',
    },
    {
      initial: 'H',
      name: 'Harsha Swami',
      city: 'Mumbai',
      time: '1 month ago',
      rating: 5,
      text: 'Dear Sir I m an old member of Fitness Mukkiyam team. Just wanted to say a huge thank you for the amazing fitness class! I\'m loving the energy and vibe, and I\'m really feeling the burn (in a good way!).',
    },
    {
      initial: 'R',
      name: 'Ritika Sharma',
      city: 'Jaipur',
      time: '1 month ago',
      rating: 5,
      text: 'Fitness Mukkiyam offers a wonderful yoga experience. The classes are well-structured, calm, and suitable for all levels. The instructors are knowledgeable and helpful, making every session enjoyable.',
    },
    {
      initial: 'J',
      name: 'Jyoti Yadav',
      city: 'Lucknow',
      time: '2 months ago',
      rating: 5,
      text: 'It\'s a very amazing online fitness studio where housewife specially can do exercises at home without going to gym instructors are very helpful my overall experience with Fitness Mukkiyam is very nice.',
    },
    {
      initial: 'R',
      name: 'Raja Sahani',
      city: 'Kolkata',
      time: '2 months ago',
      rating: 5,
      text: 'Amazing experience with them gained 5kg in 40 days their diet plan is also good compared to physical gym trainers.',
    },
    {
      initial: 'P',
      name: 'Priya Nair',
      city: 'Kochi',
      time: '3 weeks ago',
      rating: 5,
      text: 'Excellent online live fitness classes. Highly professional coaches and very engaging sessions.',
    },
    {
      initial: 'R',
      name: 'Rahul Singh',
      city: 'Pune',
      time: '2 weeks ago',
      rating: 5,
      text: 'Fitness Mukkiyam is an amazing online fitness studio, especially for housewives who want to stay fit and exercise at home without going to the gym. The instructors are very supportive and helpful.',
    },
  ];

  return (
    <div className="bg-[#000000] text-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Gradient */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="px-3.5 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold rounded-full">
              Google Verified • EXCELLENT
            </span>
            <div className="flex text-yellow-400 text-sm">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
          </div>
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#ff6600]">
            REAL RESULTS • MEMBER TRANSFORMATIONS
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mt-2">
            What Our Clients Say
          </h1>
          <p className="text-gray-300 mt-3 text-base">
            Over 30,000 active members and 500+ verified 5-star reviews across India with <strong>Fitness Mukkiyam</strong>.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-b from-[#1a1a1a] to-[#111111] border border-[#333333] hover:border-[#ff6600] rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 shadow-xl hover:shadow-[#ff6600]/10"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <FaQuoteLeft className="text-2xl text-[#ff6600]/40" />
                  <div className="flex text-yellow-400 text-xs">
                    {[...Array(rev.rating)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                </div>

                <p className="text-gray-200 text-sm leading-relaxed italic mb-6">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>

              <div className="border-t border-[#333333] pt-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#ff6600] to-amber-500 text-white font-black text-sm flex items-center justify-center shadow-md">
                  {rev.initial}
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{rev.name}</h4>
                  <p className="text-[11px] text-gray-400">
                    {rev.city} • {rev.time}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 p-10 bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] border border-[#333333] rounded-3xl max-w-3xl mx-auto space-y-4 shadow-2xl">
          <h3 className="text-2xl sm:text-3xl font-black text-white">
            Ready to write your own transformation story?
          </h3>
          <p className="text-gray-300 text-sm">
            Experience our interactive 2-way live video class at just ₹1.
          </p>
          <div className="pt-2">
            <a
              href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] hover:from-[#e65c00] hover:to-[#cc2f00] text-white font-extrabold rounded-full text-xs sm:text-sm uppercase tracking-wider transition-colors shadow-lg shadow-[#ff6600]/30"
            >
              <FaWhatsapp className="text-lg" />
              <span>Book ₹1 Trial On WhatsApp (+91 86374 88702)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
