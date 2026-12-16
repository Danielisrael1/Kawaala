import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutAndVision from './components/AboutAndVision';
import CoreValues from './components/CoreValues';
import SeniorPastor from './components/SeniorPastor';
import WhatWeBelieve from './components/WhatWeBelieve';
import Gallery from './components/Gallery';
import VisitSection from './components/VisitSection';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

    const sections = document.querySelectorAll('main > section');
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    document.documentElement.classList.add('has-scroll-reveal');
    sections.forEach((section) => {
      section.dataset.scrollReveal = '';
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('has-scroll-reveal');
    };
  }, []);

  return (
    <div className="page-shell">
      <Header />
      <main>
        <Hero />
        <AboutAndVision />
        <CoreValues />
        <SeniorPastor />
        <WhatWeBelieve />
        <Gallery />
        <VisitSection />
      </main>
      <Footer />
    </div>
  );
}
