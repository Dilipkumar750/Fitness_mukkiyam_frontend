import { useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaWhatsapp, FaMapMarkerAlt, FaCheckCircle, FaPaperPlane } from 'react-icons/fa';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: 'Weight Loss Program',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        program: 'Weight Loss Program',
        message: '',
      });
    }, 4000);
  };

  return (
    <div className="bg-[#000000] text-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Gradient */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-4 py-1.5 rounded-full bg-[#ff6600]/20 border border-[#ff6600]/40 text-[#ff6600] text-xs font-black uppercase tracking-widest inline-block mb-3">
            GET IN TOUCH
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white">
            Connect with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6600] to-amber-300">
              Fitness Mukkiyam
            </span>
          </h1>
          <p className="text-gray-300 mt-3 text-base">
            Have questions about live schedules, trial passes, or our 90-day transformation program?
            Our coaches are available all 7 days a week.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Details */}
          <div className="space-y-8">
            <div className="bg-gradient-to-b from-[#1a1a1a] to-[#111111] border border-[#333333] p-8 rounded-3xl space-y-6 shadow-2xl">
              <h2 className="text-2xl font-black text-white border-l-4 border-[#ff6600] pl-3">
                Direct Contact Lines
              </h2>

              <div className="space-y-6 text-sm">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#ff6600]/20 text-[#ff6600] flex items-center justify-center text-xl flex-shrink-0 shadow-inner">
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <strong className="block text-white text-base">Phone Hotlines</strong>
                    <a href="tel:+918637488702" className="text-gray-300 hover:text-[#ff6600] block mt-1 font-bold">
                      +91 86374 88702 (Head Coach &amp; Trial Desk)
                    </a>
                    <a href="tel:+919597557006" className="text-gray-300 hover:text-[#ff6600] block mt-0.5 font-bold">
                      +91 95975 57006 (Member Coordination &amp; Support)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xl flex-shrink-0 shadow-inner">
                    <FaWhatsapp />
                  </div>
                  <div>
                    <strong className="block text-white text-base">Instant WhatsApp Desk</strong>
                    <p className="text-gray-400 text-xs mt-0.5 mb-2">
                      Get immediate replies and book your ₹1 trial in 30 seconds.
                    </p>
                    <a
                      href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-500 hover:to-emerald-400 text-white rounded-full text-xs font-black shadow-lg transition-all"
                    >
                      <FaWhatsapp className="text-base" />
                      <span>Chat on WhatsApp (+91 86374 88702)</span>
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#ff6600]/20 text-[#ff6600] flex items-center justify-center text-xl flex-shrink-0 shadow-inner">
                    <FaEnvelope />
                  </div>
                  <div>
                    <strong className="block text-white text-base">Official Email</strong>
                    <a
                      href="mailto:nknandhu.fitness@gmail.com"
                      className="text-gray-300 hover:text-[#ff6600] block mt-1 font-semibold"
                    >
                      nknandhu.fitness@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#ff6600]/20 text-[#ff6600] flex items-center justify-center text-xl flex-shrink-0 shadow-inner">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <strong className="block text-white text-base">Virtual Headquarters</strong>
                    <span className="text-gray-400 text-xs block mt-1">
                      Serving members worldwide via Live 2-Way HD Video Classes on Zoom.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Trial Callout Card */}
            <div className="p-6 bg-gradient-to-r from-[#ff6600]/25 via-[#ff3b00]/15 to-[#1a1a1a] border border-[#ff6600]/40 rounded-3xl shadow-lg">
              <span className="text-xs uppercase font-extrabold text-[#ff6600] tracking-wider block mb-1">
                Trial Pass ₹1
              </span>
              <h3 className="text-xl font-black text-white">Experience a live session</h3>
              <p className="text-gray-300 text-xs mt-1 leading-relaxed">
                Try any morning or evening batch from home. Certified coaches guide every posture.
              </p>
            </div>
          </div>

          {/* Right Form */}
          <div className="bg-gradient-to-b from-[#1a1a1a] to-[#111111] border border-[#333333] p-8 sm:p-10 rounded-3xl shadow-2xl">
            <h2 className="text-2xl font-black text-white mb-6">Send Us an Inquiry</h2>

            {submitted ? (
              <div className="bg-green-600/20 border border-green-500/40 text-green-300 p-6 rounded-2xl flex items-center gap-3">
                <FaCheckCircle className="text-3xl flex-shrink-0 text-green-400" />
                <div>
                  <h3 className="font-bold text-base">Inquiry Received!</h3>
                  <p className="text-xs mt-1 text-green-200">
                    A fitness advisor from Fitness Mukkiyam will contact you shortly via WhatsApp or phone.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs uppercase font-extrabold text-gray-300 mb-1">
                    Your Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Anand Kumar"
                    className="w-full px-4 py-3 bg-[#000000] text-white rounded-xl border border-gray-700 focus:outline-none focus:border-[#ff6600]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs uppercase font-extrabold text-gray-300 mb-1">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. anand@example.com"
                      className="w-full px-4 py-3 bg-[#000000] text-white rounded-xl border border-gray-700 focus:outline-none focus:border-[#ff6600]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs uppercase font-extrabold text-gray-300 mb-1">
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 86374 88702"
                      className="w-full px-4 py-3 bg-[#000000] text-white rounded-xl border border-gray-700 focus:outline-none focus:border-[#ff6600]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-program" className="block text-xs uppercase font-extrabold text-gray-300 mb-1">
                    Interested Program / Class
                  </label>
                  <select
                    id="contact-program"
                    name="program"
                    value={formData.program}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#000000] text-white rounded-xl border border-gray-700 focus:outline-none focus:border-[#ff6600]"
                  >
                    <option value="Weight Loss Program">Weight Loss Program (HIIT &amp; Fat Blast)</option>
                    <option value="Yoga Classes Online">Yoga Classes Online (Hatha &amp; Power Yoga)</option>
                    <option value="Zumba & Dance Fit">Zumba &amp; Bolly-Bhangra Fit</option>
                    <option value="Strength & Tone">Strength &amp; Body Tone (Zero Equipment)</option>
                    <option value="90-Day Transformation">90-Day Coach-Led Transformation</option>
                    <option value="Family Fitness Plan">Family Fitness Plan (Up to 3 Members)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs uppercase font-extrabold text-gray-300 mb-1">
                    Your Goals or Schedule Questions
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your fitness goal or preferred morning / evening time slot..."
                    className="w-full px-4 py-3 bg-[#000000] text-white rounded-xl border border-gray-700 focus:outline-none focus:border-[#ff6600] resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-[#ff6600] to-[#ff3b00] hover:from-[#e65c00] hover:to-[#cc2f00] text-white font-extrabold rounded-full uppercase tracking-wider text-sm transition-colors shadow-lg shadow-[#ff6600]/30 flex items-center justify-center gap-2"
                >
                  <FaPaperPlane />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
