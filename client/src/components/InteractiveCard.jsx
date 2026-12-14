import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  RotateCw,
} from 'lucide-react';
import {
  CONTACT_EMAIL,
  PERSONAL_MOTTO,
  SOCIAL_PROFILES,
} from '../constants/profile.js';
import { useISTClock } from '../utils/time.js';

export default function InteractiveCard() {
  const [flipped, setFlipped] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  const istTime = useISTClock(true);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);

  const smoothTiltX = useSpring(tiltX, { stiffness: 220, damping: 24 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 220, damping: 24 });
  const smoothSheenX = useSpring(sheenX, { stiffness: 220, damping: 26 });
  const smoothSheenY = useSpring(sheenY, { stiffness: 220, damping: 26 });

  const sheenBackground = useMotionTemplate`radial-gradient(280px circle at ${smoothSheenX}% ${smoothSheenY}%, rgba(163, 230, 53, 0.14), transparent 65%)`;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  function handlePointerMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    const clampedX = Math.max(0, Math.min(1, px));
    const clampedY = Math.max(0, Math.min(1, py));

    // Tilt subtly toward pointer
    tiltX.set((0.5 - clampedY) * 14);
    tiltY.set((clampedX - 0.5) * 14);
    sheenX.set(clampedX * 100);
    sheenY.set(clampedY * 100);
  }

  function handlePointerLeave() {
    tiltX.set(0);
    tiltY.set(0);
    sheenX.set(50);
    sheenY.set(50);
  }

  function handleCardClick(event) {
    if (event.target.closest('a, button')) {
      return;
    }
    setFlipped((prev) => !prev);
  }

  function handleCardKeyDown(event) {
    if (event.target !== event.currentTarget) {
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setFlipped((prev) => !prev);
    }
  }

  async function handleCopyEmail(event) {
    event.stopPropagation();

    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between font-mono text-[11px] text-[#A1A1AA]">
        <span>Move across the card to tilt · Click or tap to flip</span>
        <button
          type="button"
          onClick={() => setFlipped((prev) => !prev)}
          aria-pressed={flipped}
          aria-label={
            flipped ? 'Flip business card to front' : 'Flip business card to back'
          }
          className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-transparent px-1.5 py-0.5 text-[#A3E635] transition-colors hover:border-[rgba(163,230,53,0.45)]"
        >
          <RotateCw className="h-3 w-3" />
          <span>{flipped ? 'BACK' : 'FRONT'}</span>
        </button>
      </div>

      <div
        style={{ perspective: 1100 }}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        className="w-full"
      >
        <motion.div
          style={{
            rotateX: smoothTiltX,
            rotateY: smoothTiltY,
            transformStyle: 'preserve-3d',
          }}
          className="w-full"
        >
          <motion.div
            role="button"
            tabIndex={0}
            aria-pressed={flipped}
            aria-label={
              flipped
                ? 'Ayush Kushwaha contact card back side. Press Enter to flip to front.'
                : 'Ayush Kushwaha business card front side. Press Enter to flip for direct contact links.'
            }
            onClick={handleCardClick}
            onKeyDown={handleCardKeyDown}
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative h-[375px] w-full cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] sm:h-[360px]"
          >
            {/* FRONT FACE */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
              className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#242424] bg-[#141414] p-6 shadow-2xl transition-colors hover:border-[rgba(163,230,53,0.45)] ${
                flipped ? 'pointer-events-none' : 'pointer-events-auto'
              }`}
            >
              {/* Micro-grid surface texture */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-70"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
                  backgroundSize: '22px 22px',
                }}
              />

              {/* Pointer-tracking sheen */}
              <motion.div
                aria-hidden="true"
                style={{ background: sheenBackground }}
                className="pointer-events-none absolute inset-0"
              />

              {/* Acid Lime Corner Accents */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 h-3.5 w-3.5 border-t-2 border-l-2 border-[#A3E635]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 h-3.5 w-3.5 border-t-2 border-r-2 border-[#A3E635]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 h-3.5 w-3.5 border-b-2 border-l-2 border-[#A3E635]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 bottom-3 h-3.5 w-3.5 border-r-2 border-b-2 border-[#A3E635]"
              />

              {/* Top Row: Avatar + Status Pill */}
              <div className="relative z-10 flex items-start justify-between gap-3">
                {!imageError ? (
                  <img
                    src="/ayush.jpg"
                    alt="Ayush Kushwaha"
                    onError={() => setImageError(true)}
                    className="h-14 w-14 rounded-full object-cover object-top ring-2 ring-[#A3E635]"
                  />
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0A0A0A] ring-2 ring-[#A3E635]">
                    <span className="font-display text-lg font-bold tracking-tight text-[#A3E635]">
                      AK
                    </span>
                  </div>
                )}

                <div className="inline-flex items-center gap-2 rounded-full border border-[#242424] bg-[#0A0A0A]/90 px-3 py-1">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A3E635] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A3E635]" />
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[#FAFAFA]">
                    Open to Internships
                  </span>
                </div>
              </div>

              {/* Center Identity */}
              <div className="relative z-10 my-auto">
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#A3E635] uppercase">
                  ID // PORTFOLIO CARD
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#FAFAFA] sm:text-3xl">
                  Ayush Kushwaha
                </h3>
                <p className="mt-1 text-sm font-medium text-[#A1A1AA] sm:text-base">
                  Full Stack Developer
                </p>
              </div>

              {/* Bottom Metadata Row */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#242424] pt-4 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-[#A1A1AA]">
                  <MapPin className="h-3.5 w-3.5 text-[#A3E635]" />
                  <span>Greater Noida, UP · Remote-first</span>
                </span>
                <span className="text-[#FAFAFA] tabular-nums">{istTime}</span>
              </div>
            </div>

            {/* BACK FACE */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
              className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#242424] bg-[#141414] p-6 shadow-2xl transition-colors hover:border-[rgba(163,230,53,0.45)] ${
                flipped ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              {/* Pointer-tracking sheen */}
              <motion.div
                aria-hidden="true"
                style={{ background: sheenBackground }}
                className="pointer-events-none absolute inset-0"
              />

              {/* Header */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#A3E635] uppercase">
                  DIRECT ACCESS
                </span>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setFlipped(false);
                  }}
                  aria-label="Flip back to front of card"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#242424] bg-[#0A0A0A] px-2 py-1 font-mono text-[10px] text-[#A1A1AA] transition-colors hover:border-[rgba(163,230,53,0.45)] hover:text-[#A3E635]"
                >
                  <RotateCw className="h-3 w-3" />
                  <span>Flip</span>
                </button>
              </div>

              {/* Email Copy Row */}
              <div className="relative z-10 flex items-center justify-between gap-2 rounded-xl border border-[#242424] bg-[#0A0A0A] px-3.5 py-2.5">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  onClick={(event) => event.stopPropagation()}
                  className="truncate font-mono text-xs text-[#FAFAFA] transition-colors hover:text-[#A3E635] sm:text-sm"
                >
                  {CONTACT_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[#A3E635] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0A0A0A] transition-opacity hover:opacity-90"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* 4 Social Profile Links */}
              <div className="relative z-10 grid grid-cols-2 gap-2.5">
                {SOCIAL_PROFILES.map((profile) => (
                  <a
                    key={profile.label}
                    href={profile.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="flex items-center justify-between rounded-xl border border-[#242424] bg-[#0A0A0A] px-3 py-2.5 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[rgba(163,230,53,0.45)] hover:text-[#A3E635]"
                  >
                    <span className="font-mono">{profile.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#A3E635]" />
                  </a>
                ))}
              </div>

              {/* Personal Motto Footer */}
              <p className="relative z-10 border-t border-[#242424] pt-3 font-mono text-[11px] text-[#A1A1AA]">
                &ldquo;{PERSONAL_MOTTO}&rdquo;
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
