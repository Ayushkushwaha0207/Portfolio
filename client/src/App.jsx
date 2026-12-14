import { useEffect, useState } from 'react';
import Preloader from './components/Preloader.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import DoorsShowcase from './components/DoorsShowcase.jsx';
import MyStory from './components/MyStory.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';
import ResumeModal from './components/ResumeModal.jsx';
import { FALLBACK_PORTFOLIO, fetchPortfolio } from './services/api.js';

export default function App() {
  const [portfolio, setPortfolio] = useState(FALLBACK_PORTFOLIO);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeDoorSlug, setActiveDoorSlug] = useState(null);

  useEffect(() => {
    let active = true;

    fetchPortfolio().then((data) => {
      if (active) {
        setPortfolio({
          doors: data.doors,
          timeline: data.timeline,
        });
      }
    });

    return () => {
      active = false;
    };
  }, []);

  function handleOpenDoorFromFooter(doorSlug) {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    setActiveDoorSlug(doorSlug);
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#FAFAFA]">
      <Preloader />
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main>
        <Hero />
        <DoorsShowcase
          doors={portfolio.doors}
          activeDoorSlug={activeDoorSlug}
          onSelectDoor={setActiveDoorSlug}
        />
        <MyStory timeline={portfolio.timeline} />
        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      <Footer onOpenDoor={handleOpenDoorFromFooter} />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
