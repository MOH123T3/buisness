'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import WindowsSection from '@/components/WindowsSection';
import GallerySection from '@/components/GallerySection';
import DoorsSection from '@/components/DoorsSection';
import PowderCoatingSection from '@/components/PowderCoatingSection';
import NewsletterSection from '@/components/NewsletterSection';
import AchievementsSection from '@/components/AchievementsSection';
import BlogSection from '@/components/BlogSection';
import ContactAndFooter from '@/components/ContactAndFooter';
import BackToTopButton from '@/components/BackToTopButton';

export default function JanelasLanding() {
  const [contactSubject, setContactSubject] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const toggleTheme = () => {
    const root = document.documentElement;
    const isDark = root.classList.toggle('dark');
    try {
      localStorage.setItem('janelas-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures
    }
  };

  const handleInquiryJump = (subjectText, targetId = 'contact') => {
    setContactSubject(subjectText);
    setContactSubmitted(false);
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
      <Header onToggleTheme={toggleTheme} />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <ServicesSection
          onSelectService={(serviceId) => {
            if (serviceId === 'windows-services') {
              document.getElementById('windows')?.scrollIntoView({ behavior: 'smooth' });
            } else if (serviceId === 'doors-services') {
              document.getElementById('doors')?.scrollIntoView({ behavior: 'smooth' });
            } else if (serviceId === 'powder-coating') {
              document.getElementById('powder-coating')?.scrollIntoView({ behavior: 'smooth' });
            } else {
              handleInquiryJump('Planning & Projects Inquiry');
            }
          }}
        />
        <WindowsSection
          onSelectWindowType={(label) => handleInquiryJump(`Quote: ${label} Windows`)}
        />
        <GallerySection />
        <DoorsSection
          onSelectDoorType={(label) => handleInquiryJump(`Quote: ${label} Doors`)}
        />
        <PowderCoatingSection
          onSelectCoating={(finish) => handleInquiryJump(`Quote: Powder Coating (${finish})`)}
        />
        <NewsletterSection />
        <AchievementsSection />
        <BlogSection />
        <ContactAndFooter
          subjectValue={contactSubject}
          onSubjectChange={setContactSubject}
          submitted={contactSubmitted}
          onSubmittedChange={setContactSubmitted}
        />
      </main>
      <BackToTopButton />
    </div>
  );
}
