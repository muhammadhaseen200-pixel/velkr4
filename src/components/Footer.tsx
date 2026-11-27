import { VelkrLogo } from './VelkrLogo';

interface FooterProps {
  onOpenInbox: () => void;
}

export function Footer({ onOpenInbox }: FooterProps) {
  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#050505] py-14 md:py-16">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center border-b border-white/[0.08] pb-10">
          <div>
            <VelkrLogo size="sm" />
            <p className="mt-3 text-sm text-[#929292]">
              Digital, without the noise.
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-[#929292]"
          >
            {[
              { label: 'Home', href: '#home' },
              { label: 'About', href: '#about' },
              { label: 'Services', href: '#services' },
              { label: 'Process', href: '#process' },
              { label: 'Contact', href: '#contact' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.href);
                }}
                className="hover:text-[#F5F5F5] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center text-xs text-[#929292]">
          <p>
            © {new Date().getFullYear()} VELKR Digital Studio. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="mailto:velkr2026@gmail.com"
              className="hover:text-[#F5F5F5] transition-colors"
            >
              velkr2026@gmail.com
            </a>
            <span aria-hidden="true" className="text-white/20">
              ·
            </span>
            <button
              type="button"
              onClick={onOpenInbox}
              className="hover:text-[#F5F5F5] transition-colors cursor-pointer"
            >
              Studio Inbox
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
