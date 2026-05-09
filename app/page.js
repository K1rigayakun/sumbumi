'use client';

import dynamic from 'next/dynamic';
import { useThemeTransition } from './lib/hooks';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import IssueCards from './components/IssueCards';
import WasteSection from './components/WasteSection';
import PollutionSection from './components/PollutionSection';
import DeforestationSection from './components/DeforestationSection';

// Lazy load below-fold sections
const NationalIssues = dynamic(() => import('./components/NationalIssues'), { loading: () => null });
const ActionSection = dynamic(() => import('./components/ActionSection'), { loading: () => null });
const Footer = dynamic(() => import('./components/Footer'), { loading: () => null });

// Dynamic imports for heavy 3D/canvas/animation components (no SSR)
const ParticleCanvas = dynamic(() => import('./components/ParticleCanvas'), { ssr: false });
const EarthGlobe = dynamic(() => import('./components/EarthGlobe'), { ssr: false });
const SmoothScroll = dynamic(() => import('./components/SmoothScroll'), { ssr: false });
const GSAPAnimations = dynamic(() => import('./components/GSAPAnimations'), { ssr: false });

export default function Home() {
  // Activate scroll-driven theme transitions
  useThemeTransition();

  return (
    <SmoothScroll>
      {/* Fixed background layers */}
      <ParticleCanvas />
      <EarthGlobe />

      {/* GSAP ScrollTrigger animations */}
      <GSAPAnimations />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main style={{ position: 'relative', zIndex: 2 }}>
        <Hero />
        <About />
        <IssueCards />
        <WasteSection />
        <PollutionSection />
        <DeforestationSection />
        <NationalIssues />
        <ActionSection />
      </main>

      <Footer />
    </SmoothScroll>
  );
}
