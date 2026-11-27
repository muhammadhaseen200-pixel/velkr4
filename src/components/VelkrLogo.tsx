import { motion } from 'motion/react';

interface VelkrLogoProps {
  animated?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function VelkrLogo({
  animated = false,
  size = 'md',
  className = '',
}: VelkrLogoProps) {
  const dimensions =
    size === 'sm'
      ? { icon: 'h-5 w-5', text: 'text-base tracking-[0.22em]' }
      : size === 'lg'
        ? { icon: 'h-8 w-8', text: 'text-xl tracking-[0.28em]' }
        : { icon: 'h-6 w-6', text: 'text-lg tracking-[0.24em]' };

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 select-none ${className}`}>
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={dimensions.icon}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="velkr-silver-grad" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#C4C4CC" />
            <stop offset="100%" stopColor="#71717A" />
          </linearGradient>
        </defs>
        {/* Outer architectural diamond/prism frame */}
        <motion.path
          d="M4 6L18 32L32 6H25.5L18 20.5L10.5 6H4Z"
          stroke="url(#velkr-silver-grad)"
          strokeWidth="1.5"
          strokeLinejoin="miter"
          initial={animated ? { pathLength: 0, opacity: 0 } : false}
          animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        />
        {/* Inner precision monolith apex */}
        <motion.path
          d="M14.5 6L18 13L21.5 6H14.5Z"
          fill="url(#velkr-silver-grad)"
          initial={animated ? { opacity: 0, y: -3 } : false}
          animate={animated ? { opacity: 0.9, y: 0 } : undefined}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <span
        className={`font-display font-semibold uppercase text-[#F5F5F5] ${dimensions.text}`}
      >
        VELKR
      </span>
    </span>
  );
}
