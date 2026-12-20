import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { JourneySection } from './components/JourneySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  return (
    <div className="min-h-screen bg-[#050507] text-zinc-100">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ServicesSection onSelectService={setSelectedService} />
        <JourneySection />
        <ContactSection selectedService={selectedService} />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
