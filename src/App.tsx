import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { WhyVelkrSection } from './components/WhyVelkrSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectInquiryModal } from './components/ProjectInquiryModal';
import { StudioInboxModal } from './components/StudioInboxModal';

export default function App() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryContext, setInquiryContext] = useState('');
  const [inboxOpen, setInboxOpen] = useState(false);

  const openProjectInquiry = (context = '') => {
    setInquiryContext(context);
    setInquiryOpen(true);
  };

  const scrollToServices = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#050505] text-[#F5F5F5]">
          <Navbar onStartProject={() => openProjectInquiry()} />

          <main>
            <Hero
              onExploreServices={scrollToServices}
              onStartProject={() => openProjectInquiry()}
            />
            <AboutSection />
            <ServicesSection
              onSelectServiceInquiry={(serviceTitle) =>
                openProjectInquiry(serviceTitle)
              }
            />
            <ProcessSection />
            <WhyVelkrSection />
            <ContactSection />
          </main>

          <Footer onOpenInbox={() => setInboxOpen(true)} />

          <ProjectInquiryModal
            isOpen={inquiryOpen}
            initialContext={inquiryContext}
            onClose={() => setInquiryOpen(false)}
          />

          <StudioInboxModal
            isOpen={inboxOpen}
            onClose={() => setInboxOpen(false)}
          />
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}
