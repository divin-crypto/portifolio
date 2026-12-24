import { useCallback, useEffect, useRef, useState } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { gsap, ScrollTrigger, reducedMotion } from '../lib/motion';
import { getLenis, initSmoothScroll, stopScroll, startScroll } from '../lib/smooth';
import Preloader from './Preloader';
import Nav from './Nav';
import Footer from './Footer';
import Cursor from './Cursor';
import Grain from './Grain';
import Home from '../pages/Home';
import Work from '../pages/Work';
import Project from '../pages/Project';
import Contact from '../pages/Contact';

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [introDone, setIntroDone] = useState(false);
  const [display, setDisplay] = useState(location);
  const overlayRef = useRef(null);
  const busy = useRef(false);

  const handleReady = useCallback(() => setIntroDone(true), []);

  // Boot smooth scrolling once (module-level guard inside).
  useEffect(() => initSmoothScroll(), []);

  // Old hash links shared before clean URLs (e.g. "/#/work") → real paths.
  useEffect(() => {
    const m = window.location.hash.match(/^#\/(.*)$/);
    if (m) navigate(`/${m[1]}`, { replace: true });
  }, [navigate]);

  // Recalculate scroll positions once the intro settles and fonts load.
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

  // Arc paint transition between pages (dome leads the wipe both ways).
  useEffect(() => {
    if (location.key === display.key || busy.current) return;

    if (reducedMotion()) {
      setDisplay(location);
      window.scrollTo(0, 0);
      getLenis()?.scrollTo(0, { immediate: true });
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return;
    }

    busy.current = true;
    stopScroll();
    const overlay = overlayRef.current;
    const tl = gsap.timeline({
      onComplete: () => {
        busy.current = false;
        // Hide at rest — the dome must not poke into the viewport between transitions.
        gsap.set(overlay, { visibility: 'hidden' });
      },
    });

    tl.set(overlay, { visibility: 'visible' })
      .fromTo(
        overlay,
        { yPercent: 100 },
        { yPercent: 0, duration: 0.5, ease: 'power4.inOut' }
      )
      .add(() => {
        setDisplay(location);
        window.scrollTo(0, 0);
        getLenis()?.scrollTo(0, { immediate: true });
      })
      .to(overlay, { yPercent: 100, duration: 0.6, ease: 'power4.inOut' }, '+=0.14')
      .add(() => {
        startScroll();
        requestAnimationFrame(() => ScrollTrigger.refresh());
      });
  }, [location, display.key]);

  return (
    <div className="relative">
      <a
        href="#main"
        data-skip
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-brand-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Grain />
      <Cursor />
      <Preloader onReady={handleReady} />
      <Nav />

      <main id="main">
        <div key={display.key}>
          <Routes location={display}>
            <Route path="/" element={<Home ready={introDone} />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:slug" element={<Project />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home ready={introDone} />} />
          </Routes>
        </div>
      </main>

      <Footer />

      {/* Route transition — orange panel with a dome edge (the "rounded") */}
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[120]"
        style={{ transform: 'translateY(100%)', visibility: 'hidden' }}
      >
        <div className="absolute inset-x-0 top-0 translate-y-[-98%]">
          <svg
            viewBox="0 0 1440 200"
            preserveAspectRatio="none"
            className="block h-[14vw] max-h-[160px] w-full"
          >
            <path d="M0,200 L0,150 Q720,-40 1440,150 L1440,200 Z" fill="#FF6B00" />
          </svg>
        </div>
        <div className="absolute inset-0 bg-brand-orange" />
      </div>
    </div>
  );
}
