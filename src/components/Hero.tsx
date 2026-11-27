import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HeroSculpture } from './HeroSculpture';
import { VelkrLogo } from './VelkrLogo';

interface HeroProps {
  onExploreServices: () => void;
  onStartProject: () => void;
}

export function Hero({ onExploreServices, onStartProject }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#050505] pt-24 pb-16 flex flex-col justify-between"
    >
      {/* Atmospheric subtle radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 70% 42%, rgba(228, 228, 231, 0.09) 0%, rgba(120, 120, 130, 0.03) 34%, rgba(5, 5, 5, 0) 68%)',
        }}
      />

      {/* Subtle architectural grain */}
      <div
        aria-hidden="true"
        className="velkr-grain pointer-events-none absolute inset-0 opacity-[0.04]"
      />

      {/* Real-time Three.js metallic 3D sculpture */}
      <HeroSculpture />

      {/* Readability scrim on the left side over 3D geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050505]/95 via-[#050505]/65 to-transparent lg:via-[#050505]/45"
      />

      {/* Top subtle emblem lockup inside hero canvas */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-12 pt-6 md:pt-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-4 text-xs tracking-[0.2em] uppercase text-[#929292]"
        >
          <VelkrLogo animated size="sm" />
          <span aria-hidden="true" className="text-white/25">
            /
          </span>
          <span>Digital, without the noise.</span>
        </motion.div>
      </div>

      {/* Main editorial centerpiece */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-12 my-auto py-12">
        <div className="max-w-3xl">
          <h1 className="font-display font-semibold tracking-[-0.035em] leading-[0.94] text-[clamp(3.15rem,7.8vw,6.85rem)] text-[#F5F5F5] text-balance">
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              WE BUILD
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="block metallic-text"
            >
              DIGITAL
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              IMPRESSIONS.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 max-w-xl text-base md:text-xl leading-relaxed text-[#A8A8B0] font-normal"
          >
            Digital experiences engineered to make businesses impossible to ignore.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.54, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onExploreServices}
              className="inline-flex min-h-[48px] items-center gap-3 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] metallic-surface transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>EXPLORE SERVICES</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex min-h-[48px] items-center gap-3 border border-white/[0.18] bg-[#0B0B0D]/80 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F5F5] hover:border-[#E4E4E7] hover:bg-[#141418] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>START A PROJECT</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#929292]" aria-hidden="true" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom architectural scroll indicator & quiet studio coordinates */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-end justify-between px-6 md:px-12 pt-6 border-t border-white/[0.06]">
        <div className="hidden sm:flex items-center gap-6 text-xs text-[#929292]">
          <span>Independent Digital Studio</span>
          <span aria-hidden="true">·</span>
          <span>Design & Engineering for Ambitious Businesses</span>
        </div>

        <button
          type="button"
          onClick={() => {
            document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-[#929292] hover:text-[#F5F5F5] transition-colors cursor-pointer"
        >
          <span>Scroll to explore</span>
          <span className="relative flex h-8 w-px overflow-hidden bg-white/15">
            <motion.span
              aria-hidden="true"
              animate={{ y: ['-100%', '100%'] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="h-1/2 w-full bg-[#E4E4E7]"
            />
          </span>
        </button>
      </div>
    </section>
  );
}
