import { useCallback, useEffect, useState } from 'react';
import About from './components/About';
import BackToTop from './components/BackToTop';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import CursorGlow from './components/CursorGlow';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import ScrollProgress from './components/ScrollProgress';
import SectionDivider from './components/SectionDivider';
import Skills from './components/Skills';
import Toast from './components/Toast';

/**
 * Root single-page portfolio application.
 * Preserves exact section order:
 * Hero -> About -> Skills -> Experience -> Projects -> Certifications -> Education -> Contact
 */
export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (message, type = 'success') => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
      setTimeout(() => dismissToast(id), 3400);
    },
    [dismissToast]
  );

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Subtle static noise & faint grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-noise-overlay opacity-[0.035] dark:opacity-[0.045]"
      />

      <Loader />
      <ScrollProgress />
      <CursorGlow />

      <div className="relative z-10 flex-1 flex flex-col">
        <Navbar theme={theme} toggleTheme={toggleTheme} />

        <main className="flex-1">
          <Hero />
          <SectionDivider />
          <About />
          <SectionDivider />
          <Skills />
          <SectionDivider />
          <Experience />
          <SectionDivider />
          <Projects />
          <SectionDivider />
          <Certifications />
          <SectionDivider />
          <Education />
          <SectionDivider />
          <Contact onNotify={addToast} />
        </main>

        <Footer />
      </div>

      <BackToTop />
      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
