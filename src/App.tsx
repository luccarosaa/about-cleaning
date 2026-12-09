import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCatalog } from './components/ProductCatalog';
import { Differentials } from './components/Differentials';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const [selectedSegment, setSelectedSegment] = useState<string | null>(null);

  const handleSelectSegment = (segment: string) => {
    setSelectedSegment(segment);
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#0B1524]">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <ProductCatalog />
          <Differentials onSelectSegment={handleSelectSegment} />
          <ContactSection prefilledSegment={selectedSegment} />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
