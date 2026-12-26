import { useState } from 'react';
import { FaStar, FaWhatsapp, FaCheckCircle } from 'react-icons/fa';
import { useStudioData } from '../../context/useStudioData';
import { api } from '../../services/api';

const CATEGORIES = ['All Reviews', 'Fat Loss & Nutrition', 'Yoga & Mobility', 'Strength & Stamina'];

export default function Testimonials() {
  const { reviews, setReviews, refreshStudioData } = useStudioData();
  const [selectedCategory, setSelectedCategory] = useState('All Reviews');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [newReview, setNewReview] = useState({
    name: '',
    city: '',
    category: 'Fat Loss & Nutrition',
    outcome: '',
    text: '',
  });

  const visibleReviews =
    selectedCategory === 'All Reviews'
      ? reviews
      : reviews.filter((rev) => rev.category === selectedCategory);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newReview.name.trim() || !newReview.city.trim() || newReview.text.trim().length < 15) {
      setErrorMsg('Please enter your name, city, and at least 15 characters for your review.');
      return;
    }
    setErrorMsg('');
    setSubmitting(true);

    const payload = {
      name: newReview.name.trim(),
      city: newReview.city.trim(),
      category: newReview.category,
      outcome: newReview.outcome.trim() || 'Verified Member',
      time: 'Just now',
      rating: 5,
      text: newReview.text.trim(),
    };

    try {
      await api.createReview(payload);
      await refreshStudioData();
    } catch {
      // Fallback local state if backend is offline
      setReviews((prev) => [{ id: `local-${Date.now()}`, ...payload }, ...prev]);
    } finally {
      setSubmitting(false);
    }

    setFormSubmitted(true);
    setNewReview({
      name: '',
      city: '',
      category: 'Fat Loss & Nutrition',
      outcome: '',
      text: '',
    });
  };

  return (
    <div className="bg-[#070707] text-white min-h-screen">
      <section className="py-16 lg:py-20 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
            <span className="font-semibold text-[#FF5A00]">GOOGLE VERIFIED · 4.9 / 5.0</span>
            <span aria-hidden="true">/</span>
            <span className="inline-flex items-center gap-0.5 text-[#FF5A00]">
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black/15">
            <div className="flex flex-wrap items-center border border-black/15 bg-white">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-[#070707] text-white'
                      : 'text-neutral-700 hover:text-[#070707]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <p className="font-mono text-xs text-neutral-500 tabular-nums">
              {visibleReviews.length} VERIFIED REVIEWS
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-black/15 divide-y md:divide-y-0 md:divide-x divide-black/15 bg-white">
            {visibleReviews.map((rev, idx) => (
              <article
                key={`${rev.name}-${idx}`}
                className="p-7 flex flex-col justify-between space-y-6 border-b border-black/15"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex text-[#FF5A00] text-xs gap-0.5">
                      {[...Array(rev.rating)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-neutral-500">
                      {rev.outcome}
                    </span>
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

      {/* Member Review Submission Form */}
      <section className="py-16 lg:py-20 bg-[#0E0E0E] text-white border-b border-white/15">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold text-[#FF5A00]">SHARE YOUR EXPERIENCE</p>
            <h2 className="font-display text-4xl font-extrabold text-white">
              Training with Fitness Mukkiyam? Add your review.
            </h2>
          </div>

          <div className="bg-[#070707] border border-white/15 p-6 sm:p-8">
            {formSubmitted ? (
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <FaCheckCircle className="text-[#FF5A00] text-2xl shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      Thank you — your review is now live above!
                    </h3>
                    <p className="text-sm text-neutral-400 mt-1">
                      We appreciate you sharing your progress with our community.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setFormSubmitted(false)}
                  className="px-4 py-2 bg-white/10 hover:bg-[#FF5A00] text-white text-xs font-bold transition-colors"
                >
                  Write Another Review
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMsg && (
                  <p className="text-xs font-semibold text-[#FF5A00] bg-[#FF5A00]/10 border border-[#FF5A00]/30 px-3.5 py-2.5">
                    {errorMsg}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="review-name"
                      className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      YOUR NAME
                    </label>
                    <input
                      id="review-name"
                      type="text"
                      required
                      placeholder="e.g. Karthik M."
                      value={newReview.name}
                      onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                      className="w-full px-4 py-3 bg-[#111111] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5A00]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="review-city"
                      className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      CITY
                    </label>
                    <input
                      id="review-city"
                      type="text"
                      required
                      placeholder="e.g. Chennai"
                      value={newReview.city}
                      onChange={(e) => setNewReview({ ...newReview, city: e.target.value })}
                      className="w-full px-4 py-3 bg-[#111111] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5A00]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="review-category"
                      className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      PROGRAM FOCUS
                    </label>
                    <select
                      id="review-category"
                      value={newReview.category}
                      onChange={(e) => setNewReview({ ...newReview, category: e.target.value })}
                      className="w-full px-4 py-3 bg-[#111111] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5A00]"
                    >
                      <option value="Fat Loss & Nutrition">Fat Loss &amp; Nutrition</option>
                      <option value="Yoga & Mobility">Yoga &amp; Mobility</option>
                      <option value="Strength & Stamina">Strength &amp; Stamina</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="review-outcome"
                      className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      RESULT / MILESTONE (OPTIONAL)
                    </label>
                    <input
                      id="review-outcome"
                      type="text"
                      placeholder="e.g. Lost 5 kg in 6 weeks"
                      value={newReview.outcome}
                      onChange={(e) => setNewReview({ ...newReview, outcome: e.target.value })}
                      className="w-full px-4 py-3 bg-[#111111] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5A00]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="review-text"
                    className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
                  >
                    YOUR REVIEW
                  </label>
                  <textarea
                    id="review-text"
                    rows="3"
                    required
                    placeholder="Share how live coaching helped your routine..."
                    value={newReview.text}
                    onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                    className="w-full px-4 py-3 bg-[#111111] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5A00] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-7 py-3.5 bg-[#FF5A00] hover:bg-white hover:text-[#070707] disabled:opacity-60 text-white font-bold text-sm transition-colors whitespace-nowrap"
                >
                  {submitting ? 'Posting...' : 'Post Member Review'}
                </button>
              </form>
            )}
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
              className="inline-flex items-center gap-2 px-7 py-4 bg-[#FF5A00] hover:bg-white hover:text-[#070707] text-white font-bold text-sm transition-colors whitespace-nowrap"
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
