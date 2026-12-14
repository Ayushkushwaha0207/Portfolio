import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  GraduationCap,
  Mail,
  MapPin,
  Printer,
  Trophy,
  X,
} from 'lucide-react';
import {
  CONTACT_EMAIL,
  PERSONAL_MOTTO,
  SOCIAL_PROFILES,
} from '../constants/profile.js';

const CORE_SKILLS = [
  'React',
  'Vite',
  'Tailwind CSS',
  'Framer Motion',
  'JavaScript',
  'Node.js',
  'Express.js',
  'PostgreSQL',
  'Prisma',
  'Ollama',
];

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="resume-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="resume-print-sheet max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#242424] bg-[#141414] p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#242424] pb-5">
              <div>
                <p className="resume-print-accent font-mono text-xs tracking-widest text-[#A3E635] uppercase">
                  Resume Summary
                </p>
                <h2
                  id="resume-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-[#FAFAFA] sm:text-3xl"
                >
                  Ayush Kushwaha
                </h2>
                <p className="resume-print-muted mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#A1A1AA]">
                  <span>Full Stack Developer</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="resume-print-accent h-3.5 w-3.5 text-[#A3E635]" />
                    Greater Noida, UP (Remote-first)
                  </span>
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center gap-1.5 text-[#FAFAFA] transition-colors hover:text-[#A3E635]"
                  >
                    <Mail className="resume-print-accent h-3.5 w-3.5 text-[#A3E635]" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume modal"
                className="no-print inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#242424] bg-[#0A0A0A] text-[#A1A1AA] transition-colors hover:border-[rgba(163,230,53,0.45)] hover:text-[#FAFAFA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-5 text-sm">
              {/* Education */}
              <div>
                <h3 className="resume-print-muted font-mono text-xs tracking-widest text-[#A1A1AA] uppercase">
                  Education
                </h3>
                <div className="resume-print-card mt-2 rounded-xl border border-[#242424] bg-[#0A0A0A] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-semibold text-[#FAFAFA]">
                      <GraduationCap className="resume-print-accent h-4 w-4 text-[#A3E635]" />
                      B.Tech, Computer Science
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#A3E635] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#0A0A0A]">
                        8.3 CGPA (1st Year)
                      </span>
                      <span className="resume-print-accent font-mono text-xs text-[#A3E635]">
                        Sep 2025 — Present
                      </span>
                    </div>
                  </div>
                  <p className="resume-print-muted mt-1 text-[#A1A1AA]">
                    GL Bajaj Institute of Technology and Management · Greater
                    Noida, UP
                  </p>
                  <p className="resume-print-muted mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                    Building a strong foundation in computer science and
                    full-stack web development with a focus on real-world
                    projects and career growth.
                  </p>
                </div>
              </div>

              {/* Achievements & Hackathons */}
              <div>
                <h3 className="resume-print-muted font-mono text-xs tracking-widest text-[#A1A1AA] uppercase">
                  Achievements &amp; Hackathons
                </h3>
                <div className="resume-print-card mt-2 rounded-xl border border-[#242424] bg-[#0A0A0A] p-4">
                  <div className="flex items-center gap-2 font-semibold text-[#FAFAFA]">
                    <Trophy className="resume-print-accent h-4 w-4 text-[#A3E635]" />
                    <span>2 Hackathons (2026)</span>
                  </div>
                  <ul className="mt-2.5 space-y-2 text-xs leading-relaxed">
                    <li className="resume-print-muted flex items-start gap-2 text-[#A1A1AA]">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-[#A3E635]"
                      />
                      <span>
                        <strong className="font-semibold text-[#FAFAFA]">
                          Catalyst Hack
                        </strong>{' '}
                        (Catalyst Web Dev Community) — Built and pitched a
                        working solution.
                      </span>
                    </li>
                    <li className="resume-print-muted flex items-start gap-2 text-[#A1A1AA]">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-[#A3E635]"
                      />
                      <span>
                        <strong className="font-semibold text-[#FAFAFA]">
                          HackFront India
                        </strong>{' '}
                        (Where You Elevate, IIIT Delhi) — Competed on-site at
                        IIIT Delhi.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Featured Project */}
              <div>
                <h3 className="resume-print-muted font-mono text-xs tracking-widest text-[#A1A1AA] uppercase">
                  Featured Project
                </h3>
                <div className="resume-print-card mt-2 rounded-xl border border-[#242424] bg-[#0A0A0A] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-[#FAFAFA]">
                      Chatbot Nexora AI
                    </span>
                    <a
                      href="https://github.com/Ayushkushwaha0207/MiniProject_2026"
                      target="_blank"
                      rel="noreferrer"
                      className="resume-print-accent inline-flex items-center gap-1 font-mono text-xs text-[#A3E635] hover:underline"
                    >
                      <span>github.com/Ayushkushwaha0207/MiniProject_2026</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                  <p className="resume-print-muted mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                    A ChatGPT-style conversational AI assistant that runs
                    completely locally using Ollama—no paid AI API key required.
                    Built with React, Vite, Express, and JavaScript.
                  </p>
                </div>
              </div>

              {/* Technical Skills */}
              <div>
                <h3 className="resume-print-muted font-mono text-xs tracking-widest text-[#A1A1AA] uppercase">
                  Technical Skills
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {CORE_SKILLS.map((item) => (
                    <span
                      key={item}
                      className="resume-print-card rounded-full border border-[#242424] bg-[#0A0A0A] px-3 py-1 font-mono text-xs text-[#FAFAFA]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Developer Profiles */}
              <div>
                <h3 className="resume-print-muted font-mono text-xs tracking-widest text-[#A1A1AA] uppercase">
                  Developer Profiles
                </h3>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {SOCIAL_PROFILES.map((profile) => (
                    <a
                      key={profile.label}
                      href={profile.href}
                      target="_blank"
                      rel="noreferrer"
                      className="resume-print-card flex items-center justify-between rounded-xl border border-[#242424] bg-[#0A0A0A] px-3.5 py-2 font-mono text-xs text-[#FAFAFA] transition-colors hover:border-[rgba(163,230,53,0.45)] hover:text-[#A3E635]"
                    >
                      <span>{profile.label}</span>
                      <span className="resume-print-muted inline-flex items-center gap-1 text-[#A1A1AA]">
                        <span>{profile.handle}</span>
                        <ArrowUpRight className="no-print h-3.5 w-3.5 text-[#A3E635]" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer & Print / Save as PDF */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#242424] pt-5">
              <p className="resume-print-muted font-mono text-[11px] text-[#A1A1AA]">
                &ldquo;{PERSONAL_MOTTO}&rdquo;
              </p>

              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#A3E635] px-4 py-2 text-xs font-semibold text-[#0A0A0A] transition-opacity hover:opacity-90"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print / Save as PDF</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
