import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Menu, X } from 'lucide-react';
import { useISTClock } from '../utils/time.js';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'My Story', href: '#story' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenResume }) {
  const clockText = useISTClock(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#242424] bg-[#0A0A0A]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Left: Brand mark */}
        <a
          href="#top"
          className="group inline-flex shrink-0 items-center gap-2 font-display text-base font-semibold tracking-tight whitespace-nowrap text-[#FAFAFA] transition-colors hover:text-[#A3E635] sm:text-lg"
        >
          <span>Ayush Kushwaha</span>
          <span
            className="h-2 w-2 rounded-full bg-[#A3E635] transition-transform duration-200 group-hover:scale-125"
            aria-hidden="true"
          />
        </a>

        {/* Center: Section links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 whitespace-nowrap md:flex lg:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#A1A1AA] transition-colors duration-200 hover:text-[#FAFAFA]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: IST Clock + Resume button */}
        <div className="hidden shrink-0 items-center gap-2.5 whitespace-nowrap md:flex lg:gap-3">
          <div
            className="rounded-lg border border-[#242424] bg-[#141414] px-2.5 py-1.5 font-mono text-[11px] text-[#A1A1AA] lg:px-3 lg:text-xs"
            title="Indian Standard Time (Asia/Kolkata)"
          >
            {clockText}
          </div>
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#242424] bg-[#141414] px-3 py-1.5 text-xs font-semibold text-[#FAFAFA] transition-colors duration-200 hover:border-[rgba(163,230,53,0.45)] hover:text-[#A3E635] lg:px-3.5"
          >
            <FileText className="h-3.5 w-3.5 text-[#A3E635]" />
            <span>Resume</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#242424] bg-[#141414] text-[#FAFAFA] transition-colors hover:border-[rgba(163,230,53,0.45)] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-[#242424] bg-[#0A0A0A] md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5">
              <div className="rounded-lg border border-[#242424] bg-[#141414] px-3 py-2 font-mono text-xs text-[#A1A1AA]">
                {clockText}
              </div>

              <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#FAFAFA] transition-colors hover:bg-[#141414] hover:text-[#A3E635]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume?.();
                }}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#A3E635] px-4 py-2.5 text-sm font-semibold text-[#0A0A0A] transition-opacity hover:opacity-90"
              >
                <FileText className="h-4 w-4" />
                <span>Resume</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
