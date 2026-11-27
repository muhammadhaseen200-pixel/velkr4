import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Mail } from 'lucide-react';
import { INQUIRY_LIMITS, submitProjectInquiry } from '../lib/firebase';

export function ContactSection() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanDetails = details.trim();

    if (!cleanName) {
      setError('Please enter your name.');
      return;
    }
    if (!INQUIRY_LIMITS.EMAIL_REGEX.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (cleanDetails.length < INQUIRY_LIMITS.DETAILS_MIN) {
      setError(
        `Please share a brief overview of your project goals (at least ${INQUIRY_LIMITS.DETAILS_MIN} characters).`,
      );
      return;
    }

    setSubmitting(true);
    try {
      await submitProjectInquiry({
        name: cleanName,
        company,
        email: cleanEmail,
        details: cleanDetails,
        source: 'contact_section',
      });
      setSubmitted(true);
    } catch {
      setError(
        'Could not deliver your inquiry right now. Please try again or email velkr2026@gmail.com directly.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setName('');
    setCompany('');
    setEmail('');
    setDetails('');
    setError('');
    setSubmitted(false);
  };

  const mailtoHref = `mailto:velkr2026@gmail.com?subject=${encodeURIComponent(
    `VELKR Project Inquiry — ${name.trim() || 'New Brief'}`,
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nBusiness: ${company.trim() || 'N/A'}\nReply Email: ${email.trim()}\n\nProject Vision & Goals:\n${details.trim()}`,
  )}`;

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.08] bg-[#070708] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Left Studio Contact Info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#929292]">
                Start a Project
              </p>
              <h2 className="mt-5 font-display text-[clamp(2.4rem,4.4vw,4rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-[#F5F5F5] text-balance">
                LET&apos;S BUILD
                <br />
                SOMETHING
                <br />
                <span className="metallic-text">UNIGNORABLE.</span>
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[#A8A8B0]">
                Tell us what you are building, launching, or reimagining. We
                review every inquiry directly and respond within one business
                day.
              </p>
            </div>

            <div className="mt-12 space-y-6 border-t border-white/[0.08] pt-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#929292]">
                  Direct Studio Desk
                </p>
                <a
                  href="mailto:velkr2026@gmail.com"
                  className="mt-2 inline-block font-display text-xl text-[#F5F5F5] hover:text-[#D4D4D8] transition-colors"
                >
                  velkr2026@gmail.com
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#929292]">
                <span>Independent Creative Technology Studio</span>
                <span aria-hidden="true">·</span>
                <span>Worldwide Collaborations</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Inquiry Form */}
          <div className="lg:col-span-7 border border-white/[0.1] bg-[#0A0A0D] p-7 sm:p-10 md:p-12">
            {submitted ? (
              <div className="flex flex-col items-start justify-center py-8">
                <CheckCircle2 className="h-8 w-8 text-[#E4E4E7]" aria-hidden="true" />
                <h3 className="mt-5 font-display text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[#F5F5F5]">
                  Inquiry received, {name.trim()}.
                </h3>
                <p className="mt-3 max-w-lg text-base leading-relaxed text-[#A8A8B0]">
                  Your brief has been saved to the VELKR Studio Inbox. We will
                  follow up at <span className="text-[#F5F5F5]">{email}</span>{' '}
                  within one business day.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F5F5F5] hover:border-white hover:bg-white hover:text-[#050505] transition-colors cursor-pointer"
                  >
                    Send another inquiry
                  </button>

                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-white/[0.12] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#A8A8B0] hover:border-white/30 hover:text-[#F5F5F5] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Also send via email app</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-[0.18em] text-[#929292]"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      maxLength={INQUIRY_LIMITS.NAME_MAX}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      required
                      className="mt-2.5 w-full border border-white/[0.12] bg-[#050505] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#52525B] focus:border-[#E4E4E7] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block font-mono text-xs uppercase tracking-[0.18em] text-[#929292]"
                    >
                      Business / Brand
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      maxLength={INQUIRY_LIMITS.COMPANY_MAX}
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Studio or Company Name"
                      className="mt-2.5 w-full border border-white/[0.12] bg-[#050505] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#52525B] focus:border-[#E4E4E7] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-[0.18em] text-[#929292]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    maxLength={INQUIRY_LIMITS.EMAIL_MAX}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    required
                    className="mt-2.5 w-full border border-white/[0.12] bg-[#050505] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#52525B] focus:border-[#E4E4E7] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block font-mono text-xs uppercase tracking-[0.18em] text-[#929292]"
                  >
                    Project Vision &amp; Goals *
                  </label>
                  <textarea
                    id="contact-details"
                    rows={5}
                    maxLength={INQUIRY_LIMITS.DETAILS_MAX}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Tell us about your business, target timeline, and what success looks like..."
                    required
                    className="mt-2.5 w-full resize-none border border-white/[0.12] bg-[#050505] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#52525B] focus:border-[#E4E4E7] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#FCA5A5]">
                    {error}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                  <span className="text-xs text-[#929292]">
                    Direct response within 24 business hours.
                  </span>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2.5 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] metallic-surface transition-all duration-200 whitespace-nowrap shrink-0 disabled:opacity-60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>
                      {submitting ? 'Sending Brief...' : 'Send Project Brief'}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
