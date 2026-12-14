import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, MapPin, Quote, Sparkles, Trophy } from 'lucide-react';

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const CURRENT_YEAR = 2026;

function formatTwoDigit(num) {
  return String(num).padStart(2, '0');
}

function extractCgpaLabel(entry) {
  const match = (entry?.highlights || [])
    .join(' ')
    .match(/(\d+(?:\.\d+)?\s*CGPA)/i);
  return match ? match[1].toUpperCase() : null;
}

function renderHighlightText(text) {
  const parts = String(text).split(/(\b\d+(?:\.\d+)?\s*CGPA\b)/gi);
  if (parts.length === 1) return text;

  return parts.map((part, index) =>
    /^\d+(?:\.\d+)?\s*CGPA$/i.test(part) ? (
      <strong key={index} className="font-semibold text-[#A3E635]">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

function OdometerDigit({ digit, index }) {
  const numericDigit = Number.isFinite(Number(digit)) ? Number(digit) : 0;

  return (
    <div className="relative h-16 w-11 overflow-hidden rounded-xl border border-[#242424] bg-[#141414] shadow-inner sm:h-20 sm:w-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-3 bg-gradient-to-b from-[#0A0A0A]/80 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-3 bg-gradient-to-t from-[#0A0A0A]/80 to-transparent"
      />

      <motion.div
        animate={{ y: `${-numericDigit * 10}%` }}
        transition={{
          type: 'spring',
          stiffness: 150,
          damping: 20,
          mass: 0.9,
          delay: index * 0.045,
        }}
        className="flex flex-col"
      >
        {DIGITS.map((value) => (
          <span
            key={value}
            className="flex h-16 w-full shrink-0 items-center justify-center font-mono text-3xl font-bold tracking-tight text-[#FAFAFA] tabular-nums sm:h-20 sm:text-4xl"
          >
            {value}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function MilestoneCard({ entry, index, total, isActive, onActivate }) {
  const cardRef = useRef(null);
  const isCentered = useInView(cardRef, { amount: 0.65 });

  useEffect(() => {
    if (isCentered) {
      onActivate(index);
    }
  }, [isCentered, index, onActivate]);

  const cgpaLabel = extractCgpaLabel(entry);
  const isHackathon = /hackathon/i.test(entry.role || '');
  const Icon = isHackathon ? Trophy : GraduationCap;

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => onActivate(index)}
      onClick={() => onActivate(index)}
      onFocus={() => onActivate(index)}
      tabIndex={0}
      className={`relative cursor-pointer rounded-2xl border bg-[#141414] p-6 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] sm:p-7 ${
        isActive
          ? 'border-[rgba(163,230,53,0.45)]'
          : 'border-[#242424] hover:border-[rgba(163,230,53,0.45)]'
      }`}
    >
      {/* Timeline Node Dot */}
      <span
        aria-hidden="true"
        className={`absolute top-7 -left-[27px] flex h-4 w-4 items-center justify-center rounded-full border-2 bg-[#0A0A0A] transition-colors sm:-left-[31px] ${
          isActive ? 'border-[#A3E635]' : 'border-[#242424]'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isActive ? 'bg-[#A3E635]' : 'bg-[#A1A1AA]'
          }`}
        />
      </span>

      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[#242424] bg-[#0A0A0A] px-3 py-1 font-mono text-xs font-medium text-[#A3E635]">
            {entry.dateRange}
          </span>
          {cgpaLabel && (
            <span className="rounded-full bg-[#A3E635] px-3 py-1 font-mono text-xs font-bold text-[#0A0A0A]">
              {cgpaLabel} · 1st Year
            </span>
          )}
        </div>

        <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
          {formatTwoDigit(index + 1)} / {formatTwoDigit(total)}
        </span>
      </div>

      <div className="mt-4">
        <h3 className="flex items-center gap-2.5 font-display text-xl font-bold text-[#FAFAFA] sm:text-2xl">
          <Icon className="h-5 w-5 shrink-0 text-[#A3E635]" />
          <span>{entry.role}</span>
        </h3>

        <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-sm text-[#A1A1AA]">
          <span className="text-[#FAFAFA]/90">{entry.organization}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-[#A3E635]" />
            {entry.location}
          </span>
        </p>
      </div>

      {Array.isArray(entry.highlights) && entry.highlights.length > 0 && (
        <ul className="mt-5 space-y-3 border-t border-[#242424] pt-5">
          {entry.highlights.map((highlight, hIdx) => (
            <li
              key={hIdx}
              className="flex items-start gap-3 text-sm leading-relaxed text-[#A1A1AA]"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-[#A3E635]"
              />
              <span>{renderHighlightText(highlight)}</span>
            </li>
          ))}
        </ul>
      )}
    </motion.article>
  );
}

export default function MyStory({ timeline = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveringNextChapter, setHoveringNextChapter] = useState(false);

  const odometerRef = useRef(null);
  const timelineRef = useRef(null);

  const isOdometerInView = useInView(odometerRef, {
    once: true,
    amount: 0.35,
  });

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 65%'],
  });
  const spineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const safeTimeline = Array.isArray(timeline) ? timeline : [];
  const boundedIndex =
    safeTimeline.length > 0
      ? Math.min(activeIndex, safeTimeline.length - 1)
      : 0;
  const activeEntry = safeTimeline[boundedIndex] || null;

  const targetYear = hoveringNextChapter
    ? CURRENT_YEAR
    : activeEntry?.yearStart || 2026;

  // Before scrolling into view, hold 1 year prior so the reels visibly roll into targetYear on entry
  const displayedYear = isOdometerInView
    ? targetYear
    : Math.max(0, targetYear - 1);

  const yearDigits = String(displayedYear).padStart(4, '0').slice(-4).split('');

  const entryCounter =
    safeTimeline.length > 0
      ? `${formatTwoDigit(boundedIndex + 1)} / ${formatTwoDigit(safeTimeline.length)}`
      : '00 / 00';

  const activeDateLabel = hoveringNextChapter
    ? `${CURRENT_YEAR} — Next`
    : activeEntry?.dateRange || '2026';

  const handleActivateMilestone = useCallback((index) => {
    setHoveringNextChapter(false);
    setActiveIndex(index);
  }, []);

  return (
    <section
      id="story"
      className="mx-auto max-w-6xl scroll-mt-24 border-t border-[#242424] px-5 py-20 sm:px-8"
    >
      {/* Section Header */}
      <div className="mb-12 grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs tracking-[0.2em] text-[#A3E635] uppercase">
            MY STORY
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl lg:text-[2.75rem]">
            Let&apos;s go back in time.
          </h2>
        </div>

        {/* Featured Personal Motto Block */}
        <div className="lg:col-span-6">
          <blockquote className="rounded-xl border border-[#242424] border-l-4 border-l-[#A3E635] bg-[#141414] px-5 py-4">
            <div className="flex items-start gap-3">
              <Quote
                className="mt-0.5 h-4 w-4 shrink-0 text-[#A3E635]"
                aria-hidden="true"
              />
              <p className="font-display text-base font-medium tracking-tight text-[#FAFAFA] sm:text-lg">
                &ldquo;Today I am a learner, tomorrow I&apos;ll be a
                leader.&rdquo;
              </p>
            </div>
          </blockquote>
        </div>
      </div>

      {/* 2-Column Layout: Sticky Left Odometer + Right Scroll-Linked Timeline */}
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Sticky Column: Mechanical Year Odometer & Counter */}
        <div ref={odometerRef} className="lg:sticky lg:top-28 lg:col-span-5">
          <div className="rounded-2xl border border-[#242424] bg-[#141414] p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[11px] tracking-[0.18em] text-[#A1A1AA] uppercase">
                Timeline Index
              </span>
              <span className="rounded-full bg-[#A3E635] px-3 py-0.5 font-mono text-xs font-bold text-[#0A0A0A] tabular-nums">
                {entryCounter}
              </span>
            </div>

            {/* 4-Digit Mechanical Rolling-Digit Display */}
            <div
              className="mt-6 flex items-center justify-start gap-2.5 sm:gap-3"
              aria-label={`Milestone year ${displayedYear}`}
            >
              {yearDigits.map((digit, index) => (
                <OdometerDigit key={index} digit={digit} index={index} />
              ))}
            </div>

            {/* Active Date Range Pill & Helper */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#242424] pt-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#242424] bg-[#0A0A0A] px-3.5 py-1.5 font-mono text-xs font-medium text-[#A3E635]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A3E635]" />
                {activeDateLabel}
              </span>

              <span className="font-mono text-[11px] text-[#A1A1AA]">
                Scroll or hover milestone
              </span>
            </div>

            {activeEntry && !hoveringNextChapter && (
              <p className="mt-4 text-xs leading-relaxed text-[#A1A1AA]">
                {activeEntry.role} —{' '}
                <span className="text-[#FAFAFA]">
                  {activeEntry.organization}
                </span>
              </p>
            )}
            {hoveringNextChapter && (
              <p className="mt-4 text-xs leading-relaxed text-[#A1A1AA]">
                Next Chapter —{' '}
                <span className="text-[#A3E635]">
                  Open to Internships &amp; Product Teams
                </span>
              </p>
            )}
          </div>
        </div>

        {/* Right Column: Scroll-Linked Vertical Timeline */}
        <div ref={timelineRef} className="relative pl-8 sm:pl-10 lg:col-span-7">
          {/* Vertical Track Spine + Scroll-Linked Acid Lime Fill */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-[2px] rounded-full bg-[#242424] sm:left-4"
          >
            <motion.div
              style={{ scaleY: spineProgress, transformOrigin: 'top' }}
              className="h-full w-full rounded-full bg-[#A3E635] shadow-[0_0_12px_rgba(163,230,53,0.45)]"
            />
          </div>

          <div className="space-y-8">
            {/* Top Forward-Looking Node: Next Chapter */}
            <motion.article
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setHoveringNextChapter(true)}
              onMouseLeave={() => setHoveringNextChapter(false)}
              onFocus={() => setHoveringNextChapter(true)}
              onBlur={() => setHoveringNextChapter(false)}
              tabIndex={0}
              className="group relative rounded-2xl border border-dashed border-[#242424] bg-[#141414] p-6 transition-colors duration-200 hover:border-[rgba(163,230,53,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] sm:p-7"
            >
              {/* Pulsing Acid Lime Spine Dot */}
              <span
                aria-hidden="true"
                className="absolute top-7 -left-[27px] flex h-4 w-4 items-center justify-center sm:-left-[31px]"
              >
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A3E635] opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-[#0A0A0A] bg-[#A3E635]" />
              </span>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#A3E635] px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-[#0A0A0A] uppercase">
                  <Sparkles className="h-3 w-3" />
                  <span>NEXT CHAPTER · OPEN TO INTERNSHIPS</span>
                </span>
                <span className="font-mono text-xs text-[#A1A1AA]">
                  {CURRENT_YEAR}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#FAFAFA]/90 sm:text-base">
                Ready to bring full-stack engineering fundamentals, fast
                learning, and real product ownership to a high-impact
                engineering team.
              </p>
            </motion.article>

            {/* Dynamic Milestone Cards */}
            {safeTimeline.map((entry, index) => (
              <MilestoneCard
                key={entry.id || `${entry.role}-${index}`}
                entry={entry}
                index={index}
                total={safeTimeline.length}
                isActive={!hoveringNextChapter && boundedIndex === index}
                onActivate={handleActivateMilestone}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
