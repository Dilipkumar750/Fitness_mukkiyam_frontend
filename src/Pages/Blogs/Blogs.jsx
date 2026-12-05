import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight, FaWhatsapp, FaCheck } from 'react-icons/fa';
import ImageWithFallback from '../../Components/ImageWithFallback';
import { BLOG_CATEGORIES } from '../../data/blogData';
import { useStudioData } from '../../context/useStudioData';

export default function Blogs() {
  const { blogs } = useStudioData();
  const { slug } = useParams();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All Articles');

  const activeArticle = slug
    ? blogs.find((post) => post.slug === slug) || null
    : null;

  const filteredPosts =
    selectedCategory === 'All Articles'
      ? blogs
      : blogs.filter((post) => post.category === selectedCategory);

  const openArticle = (articleSlug) => {
    navigate(`/blogs/${articleSlug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeArticle = () => {
    navigate('/blogs');
  };

  return (
    <div className="bg-[#070707] text-white min-h-screen">
      {activeArticle ? (
        /* Full Article Reader View */
        <article className="pb-20">
          <section className="py-12 lg:py-16 border-b border-white/15">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <button
                type="button"
                onClick={closeArticle}
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#FF5500] hover:text-white transition-colors"
              >
                <FaArrowLeft />
                <span>BACK TO ALL ARTICLES</span>
              </button>

              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-400">
                <span className="font-semibold text-[#FF5500]">{activeArticle.category}</span>
                <span aria-hidden="true">/</span>
                <span>{activeArticle.readTime}</span>
                <span aria-hidden="true">/</span>
                <span>{activeArticle.date}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-white leading-[0.95] text-balance">
                {activeArticle.title}
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
                {activeArticle.excerpt}
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 text-xs font-mono text-neutral-400">
                <span>Written by {activeArticle.author}</span>
                <span>Matched Track: {activeArticle.relatedPlan}</span>
              </div>
            </div>
          </section>

          <section className="py-14 bg-white text-[#070707] border-b border-black/15">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              {activeArticle.image && (
                <div className="aspect-[16/9] border border-black/15 overflow-hidden bg-[#111111]">
                  <ImageWithFallback
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    fallbackTitle={activeArticle.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Key Takeaways Box */}
              <div className="bg-[#F5F4F0] border border-black/15 p-6 sm:p-8 space-y-3">
                <p className="font-mono text-xs font-bold text-[#FF5500]">KEY TAKEAWAYS</p>
                <ul className="space-y-2.5 text-sm text-neutral-800">
                  {activeArticle.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <FaCheck className="text-[#FF5500] mt-1 shrink-0 text-xs" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Article Body */}
              <div className="space-y-8">
                {activeArticle.sections.map((section) => (
                  <div key={section.heading} className="space-y-2.5">
                    <h2 className="font-display text-3xl font-extrabold text-[#070707]">
                      {section.heading}
                    </h2>
                    <p className="text-base text-neutral-700 leading-relaxed">{section.body}</p>
                  </div>
                ))}
              </div>

              {/* Action Strip */}
              <div className="bg-[#070707] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-1">
                  <p className="font-mono text-xs font-semibold text-[#FF5500]">
                    PUT THIS INTO PRACTICE LIVE
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                    Recommended Track: {activeArticle.relatedPlan}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    to="/training-plans"
                    className="px-5 py-3 bg-white text-[#070707] hover:bg-[#FF5500] hover:text-white font-bold text-xs transition-colors whitespace-nowrap"
                  >
                    View Training Plan
                  </Link>
                  <a
                    href={`https://wa.me/918637488702?text=${encodeURIComponent(
                      `Hi Fitness Mukkiyam! I read "${activeArticle.title}" and want to book a ₹1 trial class.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white font-bold text-xs inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <FaWhatsapp />
                    <span>Book ₹1 Trial</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </article>
      ) : (
        /* Blog Directory Index */
        <>
          <section className="py-16 lg:py-20 border-b border-white/15">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-400">
                <span className="font-semibold text-[#FF5500]">FITNESS MUKKIYAM JOURNAL</span>
                <span aria-hidden="true">/</span>
                <span>PROGRAMMING GUIDES &amp; HOME NUTRITION</span>
              </div>
              <h1 className="font-display text-5xl sm:text-7xl font-extrabold text-white leading-[0.9] max-w-4xl text-balance">
                Training science, home nutrition &amp; mobility briefs.
              </h1>
              <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
                Practical articles written by Fitness Mukkiyam coaches to help you build strength,
                burn stubborn fat with Indian home meals, and stay consistent all 7 days.
              </p>
            </div>
          </section>

          <section className="py-16 lg:py-20 bg-[#F5F4F0] text-[#070707] border-b border-black/15">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black/15">
                <div className="flex flex-wrap items-center border border-black/15 bg-white">
                  {BLOG_CATEGORIES.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                        selectedCategory === category
                          ? 'bg-[#070707] text-white'
                          : 'text-neutral-700 hover:text-[#070707]'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
                <p className="font-mono text-xs text-neutral-500 tabular-nums">
                  {filteredPosts.length} ARTICLES
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-black/15 divide-y md:divide-y-0 md:divide-x divide-black/15 bg-white">
                {filteredPosts.map((post) => (
                  <article
                    key={post.slug}
                    className="flex flex-col justify-between border-b border-black/15 bg-white"
                  >
                    <div>
                      {post.image && (
                        <div className="aspect-[16/10] bg-[#111111] border-b border-black/15 overflow-hidden">
                          <ImageWithFallback
                            src={post.image}
                            alt={post.title}
                            fallbackTitle={post.category}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="p-6 sm:p-7 space-y-3">
                        <div className="flex items-center justify-between font-mono text-xs text-neutral-500">
                          <span className="font-semibold text-[#FF5500]">{post.category}</span>
                          <span>{post.readTime}</span>
                        </div>
                        <h2 className="font-display text-3xl font-extrabold text-[#070707] leading-tight">
                          {post.title}
                        </h2>
                        <p className="text-sm text-neutral-600 leading-relaxed">{post.excerpt}</p>
                      </div>
                    </div>

                    <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-black/10 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-neutral-500">
                        {post.author}
                      </span>
                      <button
                        type="button"
                        onClick={() => openArticle(post.slug)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#070707] hover:text-[#FF5500] transition-colors whitespace-nowrap"
                      >
                        <span>Read Article</span>
                        <FaArrowRight className="text-[10px]" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
