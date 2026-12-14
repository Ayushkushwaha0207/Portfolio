import { ArrowUpRight, MapPin } from 'lucide-react';
import { SOCIAL_PROFILES } from '../constants/profile.js';
import { useISTClock } from '../utils/time.js';

const WORK_TRACKS = [
  { label: 'Frontend Engineering', slug: 'frontend-engineering' },
  { label: 'Full-Stack Web Apps', slug: 'full-stack-web-apps' },
  { label: 'Backend & APIs', slug: 'backend-and-apis' },
];

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'My Story', href: '#story' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer({ onOpenDoor }) {
  const istTime = useISTClock(true);

  function handleTrackClick(event, slug) {
    event.preventDefault();
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    onOpenDoor?.(slug);
  }

  return (
    <footer className="border-t border-[#242424] bg-[#0A0A0A]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Column 1: Work */}
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#A3E635] uppercase">
              Work
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {WORK_TRACKS.map((track) => (
                <li key={track.slug}>
                  <a
                    href="#work"
                    onClick={(event) => handleTrackClick(event, track.slug)}
                    className="text-[#A1A1AA] transition-colors hover:text-[#A3E635]"
                  >
                    {track.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Navigate & Profiles */}
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#A3E635] uppercase">
              Navigate &amp; Profiles
            </p>
            <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              <ul className="space-y-2.5">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-[#A1A1AA] transition-colors hover:text-[#FAFAFA]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>

              <ul className="space-y-2.5">
                {SOCIAL_PROFILES.map((profile) => (
                  <li key={profile.label}>
                    <a
                      href={profile.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#A1A1AA] transition-colors hover:text-[#A3E635]"
                    >
                      <span>{profile.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Status */}
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#A3E635] uppercase">
              Status
            </p>
            <div className="mt-4 space-y-3 rounded-xl border border-[#242424] bg-[#141414] p-4">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-[#FAFAFA]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A3E635] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A3E635]" />
                </span>
                <span>Open to internships</span>
              </div>

              <p className="flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#A3E635]" />
                <span>Remote-first · Greater Noida, UP</span>
              </p>

              <p className="border-t border-[#242424] pt-2.5 font-mono text-xs text-[#FAFAFA] tabular-nums">
                Local time (IST):{' '}
                <span className="text-[#A3E635]">{istTime}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-[#242424] pt-6 font-mono text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <span>
            © 2026 Ayush Kushwaha. Designed and built by Ayush.
          </span>
          <span className="text-[#A1A1AA]/80">
            Matte Black &amp; Acid Lime
          </span>
        </div>
      </div>
    </footer>
  );
}
