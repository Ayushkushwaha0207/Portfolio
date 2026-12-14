import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const SESSION_KEY = 'ak_preloader_seen';
const COUNT_DURATION_MS = 720;
const HOLD_AT_100_MS = 100;

function hasSeenPreloader() {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function markPreloaderSeen() {
  try {
    window.sessionStorage.setItem(SESSION_KEY, '1');
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export default function Preloader({ onComplete }) {
  const [visible, setVisible] = useState(() => !hasSeenPreloader());
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let animationFrameId = 0;
    let exitTimeoutId = 0;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const linear = Math.min(elapsed / COUNT_DURATION_MS, 1);
      // Ease-out cubic for brisk, crisp acceleration to 100
      const eased = 1 - Math.pow(1 - linear, 3);
      const nextValue = Math.round(eased * 100);
      setProgress(nextValue);

      if (linear < 1) {
        animationFrameId = window.requestAnimationFrame(tick);
      } else {
        setProgress(100);
        markPreloaderSeen();
        exitTimeoutId = window.setTimeout(() => {
          setVisible(false);
        }, HOLD_AT_100_MS);
      }
    };

    animationFrameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.clearTimeout(exitTimeoutId);
      document.body.style.overflow = previousOverflow;
    };
  }, [visible, onComplete]);

  const formattedCount = String(progress).padStart(3, '0');

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.body.style.overflow = '';
        onComplete?.();
      }}
    >
      {visible && (
        <motion.div
          key="portfolio-preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0A0A0A] px-6 py-8 sm:px-12 sm:py-10"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          <div className="flex items-center justify-between border-b border-[#242424] pb-4">
            <span className="font-mono text-xs tracking-[0.2em] text-[#A1A1AA] uppercase">
              Ayush Kushwaha // Portfolio
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-xs text-[#A1A1AA]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A3E635]" />
              INIT
            </span>
          </div>

          <div className="my-auto flex flex-col gap-3">
            <p className="font-mono text-xs tracking-[0.22em] text-[#A1A1AA] uppercase sm:text-sm">
              Opening up the work
            </p>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-6xl font-semibold tracking-tight text-[#A3E635] tabular-nums sm:text-8xl">
                {formattedCount}
              </span>
              <span className="font-mono text-sm text-[#A1A1AA]">/ 100</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#242424]">
              <div
                className="h-full bg-[#A3E635] transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between font-mono text-[11px] text-[#A1A1AA]">
              <span>MATTE BLACK / ACID LIME</span>
              <span>GREATER NOIDA, IST</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
