import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import AboutSection from './components/AboutSection';
import BackToTopButton from './components/BackToTopButton';
import ExperienceSection from './components/ExperienceSection';
import FinaleSection from './components/FinaleSection';
import HeroSection from './components/HeroSection';
import MerchSection from './components/MerchSection';
import Navbar from './components/Navbar';
import OrganizerContactFooter from './components/OrganizerContactFooter';
import ScheduleSection from './components/ScheduleSection';
import TicketInfoModal from './components/TicketInfoModal';
import TicketsSection from './components/TicketsSection';
import VenueSection from './components/VenueSection';
import type { TicketTier } from './data/concertData';
import { scrollToSelector } from './utils/scroll';

export default function App() {
  const [ticketModalOpen, setTicketModalOpen] = useState(false);
  const [modalTier, setModalTier] = useState<TicketTier | null>(null);
  const [prefilledSubject, setPrefilledSubject] = useState('');

  const handleOpenTicketInfo = (tier?: TicketTier) => {
    setModalTier(tier ?? null);
    setTicketModalOpen(true);
  };

  const handleInquireTier = (tierName: string) => {
    setPrefilledSubject(tierName);
    scrollToSelector('#contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-obsidian text-cream">
        <Navbar />

        <main>
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <TicketsSection
            onOpenTicketInfo={handleOpenTicketInfo}
            onInquireTier={handleInquireTier}
          />
          <ScheduleSection />
          <VenueSection />
          <MerchSection />
          <FinaleSection />
          <OrganizerContactFooter prefilledSubject={prefilledSubject} />
        </main>

        <TicketInfoModal
          isOpen={ticketModalOpen}
          selectedTier={modalTier}
          onClose={() => setTicketModalOpen(false)}
          onProceedToInquiry={handleInquireTier}
        />

        <BackToTopButton />
      </div>
    </MotionConfig>
  );
}
