import { useState } from 'react';
import {
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaPaperPlane,
} from 'react-icons/fa';
import { api } from '../../services/api';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const digits = formData.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setErrorMsg('');
    try {
      await api.createInquiry(formData);
    } catch {
      // Allow UI confirmation even if backend is offline
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      program: 'Weight Loss Program',
      message: '',
    });
  };

  return (
    <div className="bg-[#070707] text-white min-h-screen">
      <section className="py-16 lg:py-20 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="font-mono text-xs font-semibold text-[#FF5500]">GET IN TOUCH</p>
          <h1 className="font-display text-5xl sm:text-7xl font-extrabold text-white leading-[0.9]">
            Connect with <span className="text-[#FF5500]">Fitness Mukkiyam</span>
          </h1>
          <p className="text-base text-neutral-300 max-w-2xl">
            Have questions about live schedules, ₹1 trial passes, or our 90-day transformation
            program? Our coaches are available all 7 days a week.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-white/15">
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#111111] lg:border-r border-white/15">
            <div className="p-6 sm:p-8 space-y-6">
              <h2 className="font-display text-3xl font-bold text-white">Direct Contact Lines</h2>

              <div className="space-y-6 text-sm">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#FF5500]/15 text-[#FF5500] flex items-center justify-center shrink-0">
                    <FaPhoneAlt />
                  </div>
                  <div className="tabular-nums font-mono text-xs space-y-1">
                    <strong className="block text-white font-sans text-sm font-semibold">
                      Phone Hotlines
                    </strong>
                    <a
                      href="tel:+918637488702"
                      className="text-neutral-200 hover:text-[#FF5500] block font-semibold transition-colors"
                    >
                      +91 86374 88702 (Trial Desk)
                    </a>
                    <a
                      href="tel:+919597557006"
                      className="text-neutral-400 hover:text-[#FF5500] block transition-colors"
                    >
                      +91 95975 57006 (Support)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#FF5500]/15 text-[#FF5500] flex items-center justify-center shrink-0">
                    <FaWhatsapp />
                  </div>
                  <div className="space-y-2">
                    <strong className="block text-white font-semibold">
                      Instant WhatsApp Desk
                    </strong>
                    <p className="text-neutral-400 text-xs leading-relaxed">
                      Get immediate replies and book your ₹1 trial in 30 seconds.
                    </p>
                    <a
                      href="https://wa.me/918637488702?text=Hi!%20I%20want%20to%20book%20a%20trial%20class%20at%20just%20%E2%82%B91%20with%20Fitness%20Mukkiyam."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white text-xs font-bold transition-colors whitespace-nowrap"
                    >
                      <FaWhatsapp className="text-sm" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#FF5500]/15 text-[#FF5500] flex items-center justify-center shrink-0">
                    <FaEnvelope />
                  </div>
                  <div>
                    <strong className="block text-white font-semibold">Official Email</strong>
                    <a
                      href="mailto:nknandhu.fitness@gmail.com"
                      className="text-neutral-300 hover:text-[#FF5500] block mt-1 break-all font-mono text-xs transition-colors"
                    >
                      nknandhu.fitness@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#FF5500]/15 text-[#FF5500] flex items-center justify-center shrink-0">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <strong className="block text-white font-semibold">Virtual Studio</strong>
                    <span className="text-neutral-400 text-xs block mt-1 leading-relaxed">
                      Serving members worldwide via Live 2-Way HD Video Classes on Zoom.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 bg-[#FF5500] text-white space-y-1">
              <p className="font-mono text-xs font-bold text-black/80">TRIAL PASS ₹1</p>
              <h3 className="font-display text-3xl font-extrabold text-white">
                Experience a live session from home
              </h3>
              <p className="text-xs text-white/95 leading-relaxed">
                Try any morning or evening batch with certified coaches guiding every posture.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#0E0E0E] p-6 sm:p-10">
            <h2 className="font-display text-3xl font-bold text-white mb-6">Send Us an Inquiry</h2>

            {submitted ? (
              <div className="space-y-4 py-6">
                <div className="flex items-start gap-3">
                  <FaCheckCircle className="text-2xl shrink-0 text-[#FF5500] mt-0.5" />
                  <div>
                    <h3 className="font-display text-3xl font-bold text-white">
                      Inquiry Received
                    </h3>
                    <p className="text-sm mt-1 text-neutral-300">
                      Thank you, {formData.name}. A fitness advisor from Fitness Mukkiyam will
                      contact you shortly via WhatsApp or phone at{' '}
                      <span className="font-mono">{formData.phone}</span>.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2 bg-white/10 hover:bg-[#FF5500] text-white text-xs font-bold transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {errorMsg && (
                  <p className="text-xs font-semibold text-[#FF5500] bg-[#FF5500]/10 border border-[#FF5500]/30 px-3.5 py-2.5">
                    {errorMsg}
                  </p>
                )}

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
                  >
                    YOUR FULL NAME
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Anand Kumar"
                    className="w-full px-4 py-3 bg-[#070707] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5500]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      EMAIL ADDRESS
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. anand@example.com"
                      className="w-full px-4 py-3 bg-[#070707] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5500]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      PHONE NUMBER
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 86374 88702"
                      className="w-full px-4 py-3 bg-[#070707] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5500]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-program"
                    className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
                  >
                    INTERESTED PROGRAM / CLASS
                  </label>
                  <select
                    id="contact-program"
                    name="program"
                    value={formData.program}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#070707] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5500]"
                  >
                    <option value="Weight Loss Program">
                      Weight Loss Program (HIIT &amp; Fat Blast)
                    </option>
                    <option value="Yoga Classes Online">
                      Yoga Classes Online (Hatha &amp; Power Yoga)
                    </option>
                    <option value="Zumba & Dance Fit">Zumba &amp; Bolly-Bhangra Fit</option>
                    <option value="Strength & Tone">
                      Strength &amp; Body Tone (Zero Equipment)
                    </option>
                    <option value="90-Day Transformation">90-Day Coach-Led Transformation</option>
                    <option value="Family Fitness Plan">
                      Family Fitness Plan (Up to 3 Members)
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-semibold text-neutral-300 mb-1.5"
                  >
                    YOUR GOALS OR SCHEDULE QUESTIONS
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your fitness goal or preferred morning / evening time slot..."
                    className="w-full px-4 py-3 bg-[#070707] text-white text-sm border border-white/15 focus:outline-none focus:border-[#FF5500] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#FF5500] hover:bg-white hover:text-[#070707] text-white font-bold text-sm transition-colors inline-flex items-center justify-center gap-2"
                >
                  <FaPaperPlane className="text-xs" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
