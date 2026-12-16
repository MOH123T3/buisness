'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <Button
      type="button"
      size="icon"
      onClick={scrollToTop}
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`group fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-[#434E6E] dark:bg-[#1A2234] text-white dark:text-[#D9C6A5] border-2 border-[#D9C6A5] shadow-[0_12px_30px_rgba(20,27,45,0.28)] hover:bg-[#D9C6A5] dark:hover:bg-[#D9C6A5] hover:text-[#2B334A] dark:hover:text-[#1A2234] hover:-translate-y-1 transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUp
        size={18}
        strokeWidth={2.2}
        className="transition-transform duration-200 group-hover:-translate-y-0.5"
      />
    </Button>
  );
}
