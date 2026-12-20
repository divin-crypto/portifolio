import { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from './lib/motion';
import Preloader from './components/Preloader';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Work from './components/Work';
import About from './components/About';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import Grain from './components/Grain';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const handleReady = useCallback(() => setIntroDone(true), []);

  // Recalculate scroll positions once the intro is over and web fonts settle.
  useEffect(() => {
    if (!introDone) return;
    const refresh = () => ScrollTrigger.refresh();
    const raf = requestAnimationFrame(refresh);
    document.fonts?.ready.then(refresh).catch(() => {});
    window.addEventListener('load', refresh);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('load', refresh);
    };
  }, [introDone]);

  return (
    <div className="relative">
      <a
        href="#work"
        data-skip
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-brand-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Grain />
      <Cursor />
      <Preloader onReady={handleReady} />
      <Nav />

      <main>
        <Hero ready={introDone} />
        <Work />
        <About />
        <Team />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
