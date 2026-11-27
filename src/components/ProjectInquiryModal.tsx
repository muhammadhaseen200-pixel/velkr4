import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowUpRight, CheckCircle2, Mail } from 'lucide-react';
import { INQUIRY_LIMITS, submitProjectInquiry } from '../lib/firebase';

interface ProjectInquiryModalProps {
  isOpen: boolean;
  initialContext?: string;
  onClose: () => void;
}

export function ProjectInquiryModal({
  isOpen,
  initialContext = '',
  onClose,
}: ProjectInquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (initialContext) {
      setNotes(`Inquiry regarding ${initialContext.toLowerCase()}: `);
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, initialContext, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanNotes = notes.trim();

    if (!cleanName) {
      setError('Please provide your name.');
      return;
    }
    if (!INQUIRY_LIMITS.EMAIL_REGEX.test(cleanEmail)) {
      setError('Please provide a valid email address.');
      return;
    }
    if (cleanNotes.length < INQUIRY_LIMITS.DETAILS_MIN) {
      setError(
        `Please describe your project briefly (at least ${INQUIRY_LIMITS.DETAILS_MIN} characters).`,
      );
      return;
    }

    setSubmitting(true);
    try {
      await submitProjectInquiry({
        name: cleanName,
        company: '',
        email: cleanEmail,
        details: cleanNotes,
        source: 'project_modal',
      });
      setSent(true);
    } catch {
      setError(
        'Could not submit your inquiry right now. Please try again or email velkr2026@gmail.com.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setSent(false);
    setError('');
    setName('');
    setEmail('');
    setNotes('');
    onClose();
  };

  const mailtoHref = `mailto:velkr2026@gmail.com?subject=${encodeURIComponent(
    `VELKR Project Inquiry — ${name.trim() || 'New Brief'}`,
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nReply Email: ${email.trim()}\n\nProject Overview:\n${notes.trim()}`,
  )}`;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="start-project-heading"
        onClick={handleClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-xl border border-white/[0.15] bg-[#08080A] p-7 sm:p-10 text-[#F5F5F5]"
        >
          <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#929292]">
                VELKR Studio Brief
              </p>
              <h2
                id="start-project-heading"
                className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em]"
              >
                Start a Project
              </h2>
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close project inquiry modal"
              className="inline-flex h-10 w-10 items-center justify-center border border-white/[0.12] text-[#F5F5F5] hover:bg-white hover:text-[#050505] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {sent ? (
            <div className="py-8">
              <CheckCircle2 className="h-8 w-8 text-[#E4E4E7]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#F5F5F5]">
                Brief submitted.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A8A8B0]">
                Thank you, {name.trim()}. Your brief has been saved to the VELKR
                Studio Inbox, and we will reach out to{' '}
                <span className="text-[#F5F5F5]">{email}</span> within one
                business day.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex min-h-[44px] items-center px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] metallic-surface cursor-pointer"
                >
                  Return to VELKR
                </button>
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-white/[0.14] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#A8A8B0] hover:border-white/30 hover:text-[#F5F5F5] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Send email copy</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="modal-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#929292]"
                  >
                    Name *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    maxLength={INQUIRY_LIMITS.NAME_MAX}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-2 w-full border border-white/[0.12] bg-[#050505] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#52525B] focus:border-[#E4E4E7] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#929292]"
                  >
                    Email *
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    maxLength={INQUIRY_LIMITS.EMAIL_MAX}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@brand.com"
                    className="mt-2 w-full border border-white/[0.12] bg-[#050505] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#52525B] focus:border-[#E4E4E7] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-notes"
                  className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#929292]"
                >
                  Project Overview *
                </label>
                <textarea
                  id="modal-notes"
                  rows={4}
                  maxLength={INQUIRY_LIMITS.DETAILS_MAX}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share your business, timeline, and goals..."
                  className="mt-2 w-full resize-none border border-white/[0.12] bg-[#050505] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#52525B] focus:border-[#E4E4E7] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#FCA5A5]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full min-h-[48px] items-center justify-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] metallic-surface disabled:opacity-60 cursor-pointer"
              >
                <span>{submitting ? 'Submitting...' : 'Submit Inquiry'}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
