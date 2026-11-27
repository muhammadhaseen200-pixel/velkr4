import { motion } from 'motion/react';
import { WHY_VELKR_ADVANTAGES } from '../data/studioData';

export function WhyVelkrSection() {
  return (
    <section
      id="why-velkr"
      className="relative border-t border-white/[0.08] bg-[#050505] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Header Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#929292]">
              Why VELKR
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.25rem,4.2vw,3.9rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-[#F5F5F5] text-balance">
              NOT JUST ANOTHER{' '}
              <span className="metallic-text">WEBSITE.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#A8A8B0]">
              Small businesses rarely need more digital clutter—they need a
              sharp, reliable platform engineered to earn trust on first
              contact.
            </p>
          </motion.div>

          {/* Right 6-Point Engineering & Craft Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-white/[0.08]">
            {WHY_VELKR_ADVANTAGES.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group border-r border-b border-white/[0.08] bg-[#060607] p-7 md:p-8 transition-colors duration-200 hover:bg-[#0C0C0F]"
              >
                <span className="font-mono text-xs tracking-[0.18em] text-[#929292] tabular-nums group-hover:text-[#E4E4E7] transition-colors">
                  {item.number}
                </span>
                <h3 className="mt-4 font-display text-lg md:text-xl font-semibold tracking-[-0.015em] text-[#F5F5F5]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#929292] group-hover:text-[#B4B4BC] transition-colors">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
