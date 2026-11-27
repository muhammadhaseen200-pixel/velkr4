import { motion } from 'motion/react';
import { PRINCIPLES } from '../data/studioData';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-white/[0.08] bg-[#050505] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20 items-start">
          {/* Left editorial statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 lg:sticky lg:top-28"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#929292]">
              About VELKR
            </p>

            <h2 className="mt-6 font-display text-[clamp(2.4rem,4.5vw,4.1rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-[#F5F5F5] text-balance">
              SMALL STUDIO.
              <br />
              <span className="metallic-text">BIG DIGITAL ENERGY.</span>
            </h2>

            <p className="mt-8 max-w-xl text-base md:text-lg leading-[1.7] text-[#A8A8B0]">
              VELKR is an independent digital studio focused on creating powerful
              online experiences for ambitious businesses. We combine thoughtful
              design, modern technology and creative execution to turn ideas
              into digital experiences.
            </p>

            <div className="mt-10 flex items-center gap-6 border-t border-white/[0.08] pt-6 text-xs text-[#929292]">
              <span>Independent Practice</span>
              <span aria-hidden="true">·</span>
              <span>Direct Senior Execution</span>
              <span aria-hidden="true">·</span>
              <span>Zero Template Shortcuts</span>
            </div>
          </motion.div>

          {/* Right: 3 Guiding Principles separated by graphite hairlines */}
          <div className="lg:col-span-6 border-t border-white/[0.08]">
            {PRINCIPLES.map((principle, idx) => (
              <motion.article
                key={principle.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group border-b border-white/[0.08] py-9 md:py-11 transition-colors duration-200 hover:border-white/25"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-baseline sm:gap-8">
                  <span className="font-mono text-sm tracking-[0.18em] text-[#929292] tabular-nums transition-colors duration-200 group-hover:text-[#E4E4E7]">
                    {principle.number}
                  </span>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-[-0.02em] text-[#F5F5F5]">
                        {principle.title}
                      </h3>
                      <span className="text-sm font-medium text-[#D4D4D8]">
                        {principle.statement}
                      </span>
                    </div>

                    <p className="mt-3 text-sm md:text-base leading-relaxed text-[#929292] group-hover:text-[#B4B4BC] transition-colors duration-200">
                      {principle.detail}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
