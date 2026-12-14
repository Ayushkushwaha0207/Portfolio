import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Cpu,
  FolderGit2,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';

const SHORT_TAB_LABELS = {
  'frontend-engineering': 'Frontend',
  'full-stack-web-apps': 'Full-Stack',
  'backend-and-apis': 'Backend',
};

function getTabLabel(door) {
  return `${door.number} ${SHORT_TAB_LABELS[door.slug] || door.title}`;
}

function NexoraPreviewMockup() {
  return (
    <div className="overflow-hidden rounded-xl border border-[#242424] bg-[#0A0A0A]">
      {/* Window chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#242424] bg-[#141414]/80 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#242424]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#242424]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#A3E635]/70" />
          <span className="ml-2 font-mono text-[11px] text-[#A1A1AA]">
            nexora-ai // local-session
          </span>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#242424] bg-[#0A0A0A] px-2.5 py-1">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A3E635] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A3E635]" />
          </span>
          <span className="font-mono text-[11px] text-[#A3E635]">
            ollama run · local
          </span>
        </div>
      </div>

      {/* Terminal + Chat exchange */}
      <div className="space-y-4 p-4 sm:p-5">
        <div className="flex items-center gap-2 rounded-lg border border-[#242424] bg-[#141414] px-3 py-2 font-mono text-xs text-[#A1A1AA]">
          <Terminal className="h-3.5 w-3.5 shrink-0 text-[#A3E635]" />
          <span className="truncate">
            <span className="text-[#A3E635]">$</span> ollama run &amp; express
            stream proxy ready on localhost:5000
          </span>
        </div>

        <div className="space-y-3">
          <div className="ml-auto max-w-[86%] rounded-xl rounded-tr-sm border border-[#242424] bg-[#141414] px-3.5 py-2.5 text-xs leading-relaxed text-[#FAFAFA]">
            Summarize how Nexora AI handles LLM prompts without external API
            keys.
          </div>

          <div className="max-w-[92%] rounded-xl rounded-tl-sm border border-[rgba(163,230,53,0.28)] bg-[#141414]/90 px-3.5 py-3 text-xs leading-relaxed text-[#FAFAFA]">
            <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-[#A3E635] uppercase">
              <Cpu className="h-3 w-3" />
              <span>Nexora AI · Local Runtime</span>
            </div>
            <p className="text-[#A1A1AA]">
              Prompts flow from the{' '}
              <span className="text-[#FAFAFA]">React + Vite</span> chat client
              to the <span className="text-[#FAFAFA]">Express</span> backend and
              infer locally via <span className="text-[#A3E635]">Ollama</span> —
              keeping conversations private with zero API billing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeaturedProjectCard({ project }) {
  const isNexora = project.title.toLowerCase().includes('nexora');

  return (
    <article className="rounded-2xl border border-[#242424] bg-[#0A0A0A] p-5 transition-colors hover:border-[rgba(163,230,53,0.45)] sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A3E635] px-3 py-1 font-mono text-[11px] font-semibold tracking-wide text-[#0A0A0A]">
          <Sparkles className="h-3 w-3" />
          <span>
            {isNexora ? 'Local LLM · Zero Paid API Key' : 'Featured Project'}
          </span>
        </span>

        {project.featured && (
          <span className="rounded-full border border-[#242424] bg-[#141414] px-3 py-1 font-mono text-[11px] text-[#A3E635]">
            Featured Build
          </span>
        )}
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="space-y-4 lg:col-span-6">
          <h3 className="font-display text-2xl font-bold tracking-tight text-[#FAFAFA] sm:text-3xl">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-[#FAFAFA]/90 sm:text-base">
            {project.summary}
          </p>
          {project.description && project.description !== project.summary && (
            <p className="text-sm leading-relaxed text-[#A1A1AA]">
              {project.description}
            </p>
          )}

          <div className="pt-1">
            <p className="mb-2 font-mono text-[11px] tracking-wider text-[#A1A1AA] uppercase">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.techStack?.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[#242424] bg-[#0A0A0A] px-3 py-1 font-mono text-xs text-[#FAFAFA] transition-colors hover:border-[rgba(163,230,53,0.45)] hover:text-[#A3E635]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#A3E635] px-4 py-2.5 text-sm font-semibold text-[#0A0A0A] transition-opacity hover:opacity-90"
              >
                <span>View on GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#242424] bg-[#141414] px-4 py-2.5 text-sm font-semibold text-[#FAFAFA] transition-colors hover:border-[rgba(163,230,53,0.45)] hover:text-[#A3E635]"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        <div className="lg:col-span-6">
          {project.imageUrl ? (
            <div className="overflow-hidden rounded-xl border border-[#242424] bg-[#141414]">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="h-full w-full object-cover"
              />
            </div>
          ) : isNexora ? (
            <NexoraPreviewMockup />
          ) : (
            <div className="flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-[#242424] bg-[#141414] p-6 text-center">
              <FolderGit2 className="h-8 w-8 text-[#A3E635]" />
              <p className="mt-3 font-mono text-xs text-[#A1A1AA]">
                Source repository available on GitHub
              </p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function PlaceholderProjectCard({ project }) {
  return (
    <article className="rounded-2xl border border-dashed border-[#242424] bg-[#0A0A0A]/80 p-6 transition-colors hover:border-[rgba(163,230,53,0.45)] sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#242424] bg-[#141414] px-3 py-1 font-mono text-[11px] tracking-wider text-[#A1A1AA] uppercase">
          <Clock className="h-3.5 w-3.5 text-[#A3E635]" />
          <span>In Progress // Coming Soon</span>
        </span>
      </div>

      <h3 className="mt-5 font-display text-xl font-semibold text-[#FAFAFA] sm:text-2xl">
        {project.title}
      </h3>
      <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A1A1AA]">
        {project.summary}
      </p>

      <div className="mt-5">
        <p className="mb-2 font-mono text-[11px] tracking-wider text-[#A1A1AA] uppercase">
          Planned Stack
        </p>
        <div className="flex flex-wrap gap-2">
          {project.techStack?.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-[#242424] bg-[#141414] px-3 py-1 font-mono text-xs text-[#A1A1AA] transition-colors hover:border-[rgba(163,230,53,0.45)] hover:text-[#FAFAFA]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {project.githubUrl && (
        <div className="mt-6">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#242424] bg-[#141414] px-4 py-2.5 font-mono text-xs font-semibold text-[#FAFAFA] transition-colors hover:border-[rgba(163,230,53,0.45)] hover:text-[#A3E635]"
          >
            <span>Explore My GitHub</span>
            <ArrowUpRight className="h-4 w-4 text-[#A3E635]" />
          </a>
        </div>
      )}
    </article>
  );
}

function ArchitecturalDoor({ door, onOpen }) {
  const [hovered, setHovered] = useState(false);

  const projects = Array.isArray(door.projects) ? door.projects : [];
  const featuredCount = projects.filter(
    (project) => project.featured && !project.isPlaceholder
  ).length;
  const liveCount = projects.filter((project) => !project.isPlaceholder).length;

  const projectIndicator =
    liveCount > 0
      ? `${liveCount} Live Project${liveCount === 1 ? '' : 's'}`
      : `${projects.length} Upcoming Showcase`;

  return (
    <div
      className="min-w-[82vw] shrink-0 snap-center sm:min-w-[340px] lg:min-w-0"
      style={{ perspective: 1000 }}
    >
      <div className="relative min-h-[420px] rounded-2xl border border-[#242424] bg-[#0A0A0A] p-2">
        {/* Ajar acid-lime light spill behind right edge of door */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute top-3 right-2 bottom-3 w-20 rounded-r-xl bg-gradient-to-l from-[#A3E635]/25 via-[#A3E635]/10 to-transparent"
        />
        <motion.div
          aria-hidden="true"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none absolute top-4 right-2 bottom-4 w-[2px] rounded-full bg-[#A3E635] shadow-[0_0_16px_rgba(163,230,53,0.75)]"
        />

        {/* Swinging Door Leaf */}
        <motion.button
          type="button"
          onClick={() => onOpen(door.slug)}
          onHoverStart={() => setHovered(true)}
          onHoverEnd={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
          animate={{
            rotateY: hovered ? -10 : 0,
            borderColor: hovered
              ? 'rgba(163, 230, 53, 0.45)'
              : 'rgba(36, 36, 36, 1)',
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          style={{
            transformOrigin: 'left center',
            transformStyle: 'preserve-3d',
          }}
          aria-label={`Enter Door ${door.number}: ${door.title}`}
          className="group relative flex min-h-[402px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-[#242424] bg-[#141414] p-6 text-left shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
        >
          {/* Recessed architectural inner door panels */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-lg border border-[#242424]/70"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-9 bottom-16 left-9 h-24 rounded-md border border-[#242424]/50 bg-[#0A0A0A]/25"
          />

          {/* Vertical Door-Handle Bar in Acid Lime */}
          <span
            aria-hidden="true"
            className={`absolute top-1/2 right-4 z-10 h-14 w-1.5 -translate-y-1/2 rounded-full bg-[#A3E635] transition-all duration-200 ${
              hovered
                ? 'h-16 shadow-[0_0_16px_rgba(163,230,53,0.7)]'
                : 'opacity-85'
            }`}
          />

          {/* Top Metadata Row */}
          <div className="relative z-10 flex items-start justify-between gap-3 pr-4">
            <span className="font-mono text-4xl font-bold tracking-tighter text-[#A3E635] sm:text-5xl">
              {door.number}
            </span>

            {featuredCount > 0 ? (
              <span className="rounded-full bg-[#A3E635] px-3 py-1 font-mono text-[11px] font-semibold text-[#0A0A0A]">
                {featuredCount} Featured Project{featuredCount > 1 ? 's' : ''}
              </span>
            ) : (
              <span className="rounded-full border border-[#242424] bg-[#0A0A0A] px-3 py-1 font-mono text-[11px] text-[#A1A1AA]">
                {door.slug}
              </span>
            )}
          </div>

          {/* Middle Door Title & Subtitle */}
          <div className="relative z-10 my-auto py-8 pr-6">
            <h3 className="font-display text-2xl font-bold tracking-tight text-[#FAFAFA] transition-colors group-hover:text-[#A3E635]">
              {door.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
              {door.subtitle}
            </p>
          </div>

          {/* Bottom Indicator & Reveal Label */}
          <div className="relative z-10 flex items-center justify-between gap-2 border-t border-[#242424] pt-4 pr-4">
            <span className="font-mono text-xs text-[#A1A1AA]">
              {projectIndicator}
            </span>
            <motion.span
              animate={{ x: hovered ? 3 : 0 }}
              transition={{ duration: 0.2 }}
              className={`inline-flex items-center gap-1 font-mono text-xs font-semibold transition-colors ${
                hovered ? 'text-[#A3E635]' : 'text-[#FAFAFA]/80'
              }`}
            >
              <span>Click to enter</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </motion.span>
          </div>
        </motion.button>
      </div>
    </div>
  );
}

export default function DoorsShowcase({
  doors = [],
  activeDoorSlug: controlledDoorSlug,
  onSelectDoor,
}) {
  const [internalDoorSlug, setInternalDoorSlug] = useState(null);

  const isControlled = controlledDoorSlug !== undefined;
  const activeDoorSlug = isControlled ? controlledDoorSlug : internalDoorSlug;
  const setActiveDoorSlug = onSelectDoor || setInternalDoorSlug;

  const activeDoor =
    doors.find((door) => door.slug === activeDoorSlug) || null;

  useEffect(() => {
    if (!activeDoor) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveDoorSlug(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeDoor, setActiveDoorSlug]);

  return (
    <section
      id="work"
      className="mx-auto max-w-6xl scroll-mt-24 border-t border-[#242424] px-5 py-20 sm:px-8"
    >
      {/* Section Header */}
      <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-[#A3E635] uppercase">
            MY WORK, ONE DOOR PER SKILL
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
            Magic happens behind the doors.
          </h2>
        </div>

        <p className="font-mono text-xs text-[#A1A1AA]">
          Click a door to enter · Swipe or hover across
        </p>
      </div>

      {/* 3 Architectural Doors: Desktop Grid + Mobile Horizontal Snap Carousel */}
      <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
        {doors.map((door) => (
          <ArchitecturalDoor
            key={door.id || door.slug}
            door={door}
            onOpen={setActiveDoorSlug}
          />
        ))}
      </div>

      {/* Interactive Project Workspace Modal */}
      <AnimatePresence>
        {activeDoor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveDoorSlug(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="door-workspace-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#242424] bg-[#141414] shadow-2xl"
            >
              {/* Top Workspace Header & Door Switcher */}
              <div className="flex flex-col gap-3 border-b border-[#242424] bg-[#0A0A0A]/90 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <button
                  type="button"
                  onClick={() => setActiveDoorSlug(null)}
                  className="inline-flex w-fit cursor-pointer items-center gap-2 font-mono text-xs font-medium text-[#A1A1AA] transition-colors hover:text-[#A3E635]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to all doors</span>
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  {doors.map((door) => {
                    const isActive = door.slug === activeDoor.slug;
                    return (
                      <button
                        key={door.slug}
                        type="button"
                        onClick={() => setActiveDoorSlug(door.slug)}
                        className={`cursor-pointer rounded-full px-3 py-1 font-mono text-xs font-medium transition-colors ${
                          isActive
                            ? 'bg-[#A3E635] text-[#0A0A0A]'
                            : 'border border-[#242424] bg-[#141414] text-[#A1A1AA] hover:border-[rgba(163,230,53,0.45)] hover:text-[#FAFAFA]'
                        }`}
                      >
                        {getTabLabel(door)}
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => setActiveDoorSlug(null)}
                    aria-label="Close project workspace"
                    className="ml-1 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#242424] bg-[#141414] text-[#A1A1AA] transition-colors hover:border-[rgba(163,230,53,0.45)] hover:text-[#FAFAFA]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Scrollable Door Workspace Body */}
              <div className="overflow-y-auto p-5 sm:p-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDoor.slug}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-6"
                  >
                    <div className="border-b border-[#242424] pb-5">
                      <div className="flex items-center gap-3">
                        <span className="rounded-md bg-[#A3E635] px-2.5 py-0.5 font-mono text-xs font-bold text-[#0A0A0A]">
                          DOOR {activeDoor.number}
                        </span>
                        <span className="font-mono text-xs text-[#A1A1AA]">
                          {activeDoor.subtitle}
                        </span>
                      </div>
                      <h3
                        id="door-workspace-title"
                        className="mt-3 font-display text-2xl font-bold text-[#FAFAFA] sm:text-3xl"
                      >
                        {activeDoor.title}
                      </h3>
                      {activeDoor.description && (
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A1A1AA]">
                          {activeDoor.description}
                        </p>
                      )}
                    </div>

                    <div className="space-y-5">
                      {activeDoor.projects?.map((project) =>
                        project.isPlaceholder ? (
                          <PlaceholderProjectCard
                            key={project.id || project.title}
                            project={project}
                          />
                        ) : (
                          <FeaturedProjectCard
                            key={project.id || project.title}
                            project={project}
                          />
                        )
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
