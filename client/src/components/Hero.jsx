import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';

export default function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl scroll-mt-16 flex-col justify-between px-5 pt-12 pb-8 sm:px-8 sm:pt-16 sm:pb-10"
    >
      <div className="my-auto grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Editorial Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start lg:col-span-7"
        >
          {/* Top Status Pill */}
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#242424] bg-[#141414] px-3.5 py-1.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A3E635] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#A3E635]" />
            </span>
            <span className="font-mono text-xs tracking-wide text-[#FAFAFA]">
              Undergrad Student · Open to Internships
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display text-4xl leading-[1.06] font-bold tracking-tight text-[#FAFAFA] sm:text-6xl lg:text-[4rem]">
            <span className="block">Hi, I&apos;m Ayush.</span>
            <span className="mt-1 block">
              <span className="relative inline-block text-[#A3E635]">
                Full Stack Developer.
                <span
                  aria-hidden="true"
                  className="absolute right-0 -bottom-1.5 left-0 h-[3px] rounded-full bg-[#A3E635]/80"
                />
              </span>
            </span>
          </h1>

          {/* Sub-line */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Building practical web applications from frontend interfaces to
            backend APIs. Today I am a learner, tomorrow I&apos;ll be a leader.
          </p>

          {/* Metadata Row */}
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-[#A1A1AA]">
            <span className="inline-flex items-center gap-1.5 text-[#FAFAFA]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A3E635]" />
              Open to internships
            </span>
            <span aria-hidden="true" className="text-[#242424]">
              /
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#A3E635]" />
              Remote-first · Greater Noida, UP
            </span>
          </div>

          {/* Primary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-xl bg-[#A3E635] px-5 py-3 text-sm font-semibold text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(163,230,53,0.28)]"
            >
              <span>Explore My Work</span>
              <span aria-hidden="true">↓</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-[#242424] bg-[#141414] px-5 py-3 text-sm font-semibold text-[#FAFAFA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[rgba(163,230,53,0.45)] hover:text-[#A3E635]"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Profile Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="group relative w-full max-w-[360px]">
            {/* Ambient Acid Lime Hover Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-[radial-gradient(circle_at_50%_40%,rgba(163,230,53,0.18),transparent_68%)] opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
            />

            {/* Corner Bracket Accents */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -left-2 z-20 h-5 w-5 rounded-tl-md border-t-2 border-l-2 border-[#A3E635]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -right-2 z-20 h-5 w-5 rounded-tr-md border-t-2 border-r-2 border-[#A3E635]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -left-2 z-20 h-5 w-5 rounded-bl-md border-b-2 border-l-2 border-[#A3E635]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 -bottom-2 z-20 h-5 w-5 rounded-br-md border-r-2 border-b-2 border-[#A3E635]"
            />

            {/* Portrait Container */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#242424] bg-[#141414] transition-colors duration-300 group-hover:border-[rgba(163,230,53,0.45)]">
              {!imageError ? (
                <>
                  <img
                    src="/ayush.jpg"
                    alt="Ayush Kushwaha portrait"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  {/* Soft dark bottom vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/25 to-transparent"
                  />
                </>
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#141414] px-6 text-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        'radial-gradient(#242424 1px, transparent 1px)',
                      backgroundSize: '18px 18px',
                    }}
                  />
                  <div className="relative flex h-28 w-28 items-center justify-center rounded-2xl border border-[#242424] bg-[#0A0A0A] shadow-inner">
                    <span className="font-display text-5xl font-bold tracking-tight text-[#A3E635]">
                      AK
                    </span>
                  </div>
                  <p className="relative mt-5 font-mono text-[11px] tracking-wider text-[#A1A1AA]">
                    Drop photo at client/public/ayush.jpg
                  </p>
                </div>
              )}

              {/* Floating Bottom Badge */}
              <div className="absolute right-3.5 bottom-3.5 left-3.5 z-10 flex items-center gap-2.5 rounded-xl border border-[#242424] bg-[#0A0A0A]/90 px-3.5 py-2.5 backdrop-blur-md">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A3E635] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A3E635]" />
                </span>
                <span className="truncate font-mono text-xs text-[#FAFAFA]">
                  Greater Noida · Open to Internships
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-10 flex justify-center sm:mt-12"
      >
        <a
          href="#work"
          className="inline-flex items-center gap-2 rounded-full border border-[#242424] bg-[#141414]/70 px-4 py-1.5 font-mono text-xs text-[#A1A1AA] transition-colors hover:border-[rgba(163,230,53,0.45)] hover:text-[#A3E635]"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={{ y: [0, 3, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            className="inline-flex items-center text-[#A3E635]"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
