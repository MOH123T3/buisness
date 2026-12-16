import { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import WindowsSection from './components/WindowsSection';
import GallerySection from './components/GallerySection';
import DoorsSection from './components/DoorsSection';
import PowderCoatingSection from './components/PowderCoatingSection';
import NewsletterSection from './components/NewsletterSection';
import AchievementsSection from './components/AchievementsSection';
import BlogSection from './components/BlogSection';
import ContactAndFooter from './components/ContactAndFooter';
import BackToTopButton from './components/BackToTopButton';

export default function App() {
  const [contactSubject, setContactSubject] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
      return 'dark';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('janelas-theme', theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const handleInquiryJump = (subjectText, targetId = 'contact') => {
    setContactSubject(subjectText);
    setContactSubmitted(false);
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0F1420] text-[#37415D] dark:text-[#F3F5FA] transition-colors duration-300">
      <Header theme={theme} onToggleTheme={toggleTheme} />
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
