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
