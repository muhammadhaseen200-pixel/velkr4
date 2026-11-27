import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { Check } from 'lucide-react';
import { PROCESS_STAGES } from '../data/studioData';

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.75', 'end 0.55'],
  });

  const scrollLineScale = useTransform(scrollYProgress, [0, 1], [0.15, 1]);
  const activeStage = PROCESS_STAGES[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative border-t border-white/[0.08] bg-[#070708] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end pb-14 border-b border-white/[0.08]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#929292]">
              Our Process
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.2rem,4vw,3.75rem)] font-semibold leading-[1] tracking-[-0.03em] text-[#F5F5F5] text-balance">
              FROM STRATEGY
              <br />
              TO PRODUCTION.
            </h2>
          </div>

          <p className="max-w-md text-sm md:text-base leading-relaxed text-[#929292]">
            A disciplined four-stage studio cadence engineered to eliminate
            ambiguity, protect momentum, and ship high-craft work on schedule.
          </p>
        </div>

        {/* Scroll-aware & Interactive Timeline Rail */}
        <div className="mt-12">
          <div className="relative h-px w-full bg-white/[0.08] overflow-hidden">
            <motion.div
              aria-hidden="true"
              style={{ scaleX: scrollLineScale }}
              className="h-full w-full origin-left bg-gradient-to-r from-[#71717A] via-[#E4E4E7] to-[#FFFFFF]"
            />
          </div>

          {/* 4 Interactive Stage Selector Columns */}
          <div
            role="tablist"
            aria-label="VELKR Studio Process Stages"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-white/[0.08]"
          >
            {PROCESS_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex flex-col items-start p-6 md:p-8 text-left transition-colors duration-200 border-t sm:border-t-0 sm:border-r last:border-r-0 border-white/[0.08] cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white ${
                    isActive
                      ? 'bg-[#0E0E12]'
                      : 'bg-transparent hover:bg-[#0A0A0D]'
                  }`}
                >
                  {/* Top active silver indicator */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 left-0 right-0 h-[2px] transition-opacity duration-200 ${
                      isActive ? 'bg-[#E4E4E7] opacity-100' : 'opacity-0'
                    }`}
                  />

                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono text-xs tracking-[0.18em] tabular-nums transition-colors ${
                        isActive ? 'text-[#F5F5F5]' : 'text-[#929292]'
                      }`}
                    >
                      {stage.number}
                    </span>
                    <span className="font-mono text-[11px] text-[#929292] tabular-nums">
                      {stage.cadence}
                    </span>
                  </div>

                  <h3
                    className={`mt-5 font-display text-xl md:text-2xl font-semibold tracking-[-0.02em] transition-colors ${
                      isActive
                        ? 'text-[#F5F5F5]'
                        : 'text-[#929292] group-hover:text-[#D4D4D8]'
                    }`}
                  >
                    {stage.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#929292]">
                    {stage.headline}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detailed Panel */}
          <div className="border-x border-b border-white/[0.08] bg-[#09090C] p-8 md:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.number}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start"
              >
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#929292]">
                    <span className="text-[#E4E4E7] tabular-nums">
                      STAGE {activeStage.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeStage.title}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeStage.cadence}</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[#F5F5F5]">
                    {activeStage.headline}
                  </h3>

                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A8A8B0]">
                    {activeStage.description}
                  </p>
                </div>

                <div className="lg:col-span-5 border-t border-white/[0.08] pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#929292]">
                    Key Stage Deliverables
                  </p>
                  <ul className="mt-4 space-y-3">
                    {activeStage.outputs.map((output) => (
                      <li
                        key={output}
                        className="flex items-start gap-3 text-sm md:text-base text-[#E4E4E7]"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-[#929292]"
                          aria-hidden="true"
                        />
                        <span>{output}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
