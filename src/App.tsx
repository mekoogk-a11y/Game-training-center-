import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrainingPrograms } from './components/TrainingPrograms';
import { ProfessorsSection } from './components/ProfessorsSection';
import { AdPoster50x40 } from './components/AdPoster50x40';
import { SudaneseAudioAdStudio } from './components/SudaneseAudioAdStudio';
import { AboutUsSection } from './components/AboutUsSection';
import { AnnouncementsSection } from './components/AnnouncementsSection';
import { LocationAndContactSection } from './components/LocationAndContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { RegistrationModal } from './components/RegistrationModal';
import { SmartAssistantModal } from './components/SmartAssistantModal';
import { FloatingRobotMascot } from './components/FloatingRobotMascot';
import { AdminDashboard } from './components/AdminDashboard';
import { storageService } from './services/storageService';
import { audioAdPlayer } from './services/audioEngine';
import {
  CenterInfo,
  TrainingProgram,
  Professor,
  AnnouncementItem,
  FaqItem
} from './types';

export default function App() {
  const [centerInfo, setCenterInfo] = useState<CenterInfo>(storageService.getCenterInfo());
  const [programs, setPrograms] = useState<TrainingProgram[]>(storageService.getPrograms());
  const [professors, setProfessors] = useState<Professor[]>(storageService.getProfessors());
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(storageService.getAnnouncements());
  const [faqs, setFaqs] = useState<FaqItem[]>(storageService.getFaqs());

  // Modal States
  const [isRegisterOpen, setIsRegisterOpen] = useState<boolean>(false);
  const [selectedProgramForRegister, setSelectedProgramForRegister] = useState<string>('intensive-course');
  const [isAssistantOpen, setIsAssistantOpen] = useState<boolean>(false);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);

  const refreshAllData = () => {
    setCenterInfo(storageService.getCenterInfo());
    setPrograms(storageService.getPrograms());
    setProfessors(storageService.getProfessors());
    setAnnouncements(storageService.getAnnouncements());
    setFaqs(storageService.getFaqs());
  };

  const handleOpenRegister = (programId?: string) => {
    if (programId) {
      setSelectedProgramForRegister(programId);
    }
    setIsRegisterOpen(true);
  };

  const handlePlayVoiceoverAction = () => {
    setIsAssistantOpen(false);
    const voiceSection = document.getElementById('voice-ad');
    if (voiceSection) {
      voiceSection.scrollIntoView({ behavior: 'smooth' });
    }
    const defaultTrack = storageService.getCenterInfo();
    const script = `يا هلا بيكم يا شباب ويا أساتذة القانون في السودان!
مركز قيم للتدريب المتقدم بيهديكم أقوى الفرص لتنظيم مهنة القانون والمعادلة!
سجل الآن واحجز مقعدك فوراً في الخرطوم عد حسين!`;
    audioAdPlayer.playVoiceover(script);
  };

  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900 flex flex-col antialiased selection:bg-red-600 selection:text-white font-sans" dir="rtl">
      
      {/* 1. Header Navigation */}
      <Header
        centerInfo={centerInfo}
        onOpenRegister={() => handleOpenRegister('intensive-course')}
        onOpenAssistant={() => setIsAssistantOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        
        {/* 2. Hero Section with Live Countdown & Highlights */}
        <HeroSection
          centerInfo={centerInfo}
          onOpenRegister={() => handleOpenRegister('intensive-course')}
          onOpenVoiceAd={() => {
            const el = document.getElementById('voice-ad');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenPoster={() => {
            const el = document.getElementById('ad-poster');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 3. Official Announcements Feed */}
        <AnnouncementsSection
          announcements={announcements}
          onOpenRegister={() => handleOpenRegister('intensive-course')}
        />

        {/* 4. Training Programs (Intensive, Regular, Workshops) */}
        <TrainingPrograms
          programs={programs}
          onOpenRegister={handleOpenRegister}
        />

        {/* 5. Sudanese Audio Ad Studio (صوت إعلاني حماسي صوت رجل بالعامية السودانية) */}
        <SudaneseAudioAdStudio />

        {/* 6. Official 50x40 Ad Poster (Ready to print) */}
        <AdPoster50x40
          centerInfo={centerInfo}
          onOpenRegister={() => handleOpenRegister('intensive-course')}
        />

        {/* 7. Faculty & Distinguished Law Professors */}
        <ProfessorsSection
          professors={professors}
          onOpenRegister={() => handleOpenRegister('intensive-course')}
        />

        {/* 8. About Us & Strategic Mission */}
        <AboutUsSection
          centerInfo={centerInfo}
          onOpenRegister={() => handleOpenRegister('intensive-course')}
        />

        {/* 9. Location, Directions & Direct Contact */}
        <LocationAndContactSection centerInfo={centerInfo} />

        {/* 10. Frequently Asked Questions */}
        <FaqSection
          faqs={faqs}
          onOpenSmartAssistant={() => setIsAssistantOpen(true)}
        />

      </main>

      {/* 11. Footer */}
      <Footer
        centerInfo={centerInfo}
        onOpenRegister={() => handleOpenRegister('intensive-course')}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Modals & Floating Assistants */}
      
      {/* Electronic Registration Modal */}
      <RegistrationModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        programs={programs}
        selectedProgramId={selectedProgramForRegister}
      />

      {/* Qeem Smart Assistant AI Chatbot */}
      <SmartAssistantModal
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        onOpenRegister={() => {
          setIsAssistantOpen(false);
          handleOpenRegister('intensive-course');
        }}
        onPlayVoiceAd={handlePlayVoiceoverAction}
      />

      {/* Floating Robot Mascot Widget */}
      <FloatingRobotMascot onOpen={() => setIsAssistantOpen(true)} />

      {/* Admin Management Dashboard */}
      <AdminDashboard
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        centerInfo={centerInfo}
        programs={programs}
        professors={professors}
        announcements={announcements}
        faqs={faqs}
        onDataChanged={refreshAllData}
      />

    </div>
  );
}
