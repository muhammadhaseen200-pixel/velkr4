import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, Check } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/studioData';

interface ServicesSectionProps {
  onSelectServiceInquiry: (serviceTitle: string) => void;
}

function ServiceEmblem({ type }: { type: ServiceItem['visualType'] }) {
  switch (type) {
    case 'design':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="h-11 w-11" aria-hidden="true">
          <rect
            x="6"
            y="8"
            width="36"
            height="32"
            stroke="#52525B"
            strokeWidth="1.25"
          />
          <line x1="6" y1="18" x2="42" y2="18" stroke="#52525B" strokeWidth="1.25" />
          <rect
            x="12"
            y="23"
            width="12"
            height="11"
            stroke="#E4E4E7"
            strokeWidth="1.25"
          />
          <circle cx="33" cy="28.5" r="4.5" stroke="#A1A1AA" strokeWidth="1.25" />
        </svg>
      );
    case 'development':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="h-11 w-11" aria-hidden="true">
          <polygon
            points="24,6 40,15 40,33 24,42 8,33 8,15"
            stroke="#52525B"
            strokeWidth="1.25"
          />
          <polyline
            points="19,19 14,24 19,29"
            stroke="#E4E4E7"
            strokeWidth="1.4"
          />
          <polyline
            points="29,19 34,24 29,29"
            stroke="#E4E4E7"
            strokeWidth="1.4"
          />
          <line x1="25.5" y1="17" x2="22.5" y2="31" stroke="#A1A1AA" strokeWidth="1.25" />
        </svg>
      );
    case 'ecommerce':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="h-11 w-11" aria-hidden="true">
          <rect
            x="10"
            y="16"
            width="28"
            height="24"
            stroke="#E4E4E7"
            strokeWidth="1.25"
          />
          <path
            d="M17 16V13C17 9.13401 20.134 6 24 6C27.866 6 31 9.13401 31 13V16"
            stroke="#A1A1AA"
            strokeWidth="1.25"
          />
          <line x1="16" y1="25" x2="32" y2="25" stroke="#52525B" strokeWidth="1.25" />
          <line x1="24" y1="25" x2="24" y2="34" stroke="#52525B" strokeWidth="1.25" />
        </svg>
      );
    case 'experiences':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="h-11 w-11" aria-hidden="true">
          <circle cx="24" cy="24" r="16" stroke="#52525B" strokeWidth="1.25" />
          <ellipse
            cx="24"
            cy="24"
            rx="16"
            ry="6.5"
            transform="rotate(-28 24 24)"
            stroke="#E4E4E7"
            strokeWidth="1.25"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="16"
            ry="6.5"
            transform="rotate(28 24 24)"
            stroke="#A1A1AA"
            strokeWidth="1.25"
          />
          <circle cx="24" cy="24" r="2.5" fill="#E4E4E7" />
        </svg>
      );
  }
}

export function ServicesSection({ onSelectServiceInquiry }: ServicesSectionProps) {
  const [expandedId, setExpandedId] = useState<string>('website-design');

  const toggleService = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="services"
      className="relative border-t border-white/[0.08] bg-[#070708] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end pb-14 border-b border-white/[0.08]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#929292]">
              Capabilities
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.2rem,4vw,3.75rem)] font-semibold leading-[1] tracking-[-0.03em] text-[#F5F5F5] text-balance">
              BUILT FOR CLARITY,
              <br />
              ENGINEERED TO CONVERT.
            </h2>
          </div>

          <p className="max-w-md text-sm md:text-base leading-relaxed text-[#929292]">
            Every discipline under VELKR is handled in-house—bridging brand
            architecture, motion design, and production engineering without
            handoff friction.
          </p>
        </div>

        {/* 2x2 Architectural Service Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {SERVICES.map((service, index) => {
            const isExpanded = expandedId === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group relative border transition-colors duration-200 ${
                  isExpanded
                    ? 'border-white/25 bg-[#0D0D10]'
                    : 'border-white/[0.08] bg-[#09090B] hover:border-white/20 hover:bg-[#0C0C0F]'
                }`}
              >
                <div className="p-8 md:p-10">
                  <div className="flex items-start justify-between gap-6">
                    <div className="transition-transform duration-200 group-hover:translate-x-1">
                      <ServiceEmblem type={service.visualType} />
                    </div>
                    <span className="font-mono text-xs tracking-[0.18em] text-[#929292] tabular-nums">
                      {service.index}
                    </span>
                  </div>

                  <div className="mt-8">
                    <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[#F5F5F5]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-base font-medium text-[#D4D4D8]">
                      {service.summary}
                    </p>
                    <p className="mt-4 text-sm md:text-base leading-relaxed text-[#929292]">
                      {service.description}
                    </p>
                  </div>

                  {/* Interactive Expand / Learn More Control */}
                  <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-6">
                    <button
                      type="button"
                      onClick={() => toggleService(service.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#E4E4E7] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
                    >
                      <span>{isExpanded ? 'Hide specifications' : 'Learn more'}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <span className="font-mono text-xs text-[#929292] tabular-nums">
                      {service.timeline}
                    </span>
                  </div>

                  {/* Expandable Detail Drawer */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-6 border-t border-white/[0.08] pt-6"
                      >
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#929292]">
                          Scope & Deliverables
                        </p>

                        <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-[#D4D4D8]"
                            >
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#929292]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-5">
                          <span className="text-xs text-[#929292]">
                            {service.architectureNote}
                          </span>
                          <button
                            type="button"
                            onClick={() => onSelectServiceInquiry(service.title)}
                            className="inline-flex min-h-[40px] items-center gap-2 border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F5F5] hover:border-white hover:bg-white hover:text-[#050505] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>Discuss {service.title.toLowerCase()}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
