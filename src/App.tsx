import { useEffect, useState } from 'react';
import { useMotionSystem } from './hooks/useMotionSystem';
import CustomCursor from './components/CustomCursor';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Expertise from './components/Expertise';
import SelectedWorks from './components/SelectedWorks';
import Experience from './components/Experience';
import Gallery from './components/Gallery';
import Contact from './components/Contact';

export default function App() {
  const { progress, isScrolled, navTheme, activeSection } = useMotionSystem();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <div
        className="scroll-progress"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />

      <CustomCursor />

      <Header
        isScrolled={isScrolled}
        navTheme={navTheme}
        activeSection={activeSection}
        drawerOpen={drawerOpen}
        onToggleDrawer={setDrawerOpen}
      />

      <main id="main-content">
        <Hero />
        <About />
        <Expertise />
        <SelectedWorks />
        <Experience />
        <Gallery />
        <Contact />
      </main>
    </>
  );
}
