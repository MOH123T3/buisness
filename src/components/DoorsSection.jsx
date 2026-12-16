'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { DOOR_TYPES } from '@/data/siteData';
import Reveal from '@/components/Reveal';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

function DoorIcon({ type }) {
  const cls = 'text-[#434E6E] dark:text-[#CBD2E3]';
  if (type === 'sliding') {
    return (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className={cls}>
        <rect x="4" y="4" width="28" height="28" stroke="currentColor" strokeWidth="1.5" />
        <line x1="18" y1="4" x2="18" y2="32" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 18H15M21 18H26" stroke="#D9C6A5" strokeWidth="1.6" />
      </svg>
    );
  }
  if (type === 'entry') {
    return (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className={cls}>
        <rect x="8" y="4" width="20" height="28" stroke="currentColor" strokeWidth="1.5" />
        <rect x="12" y="8" width="12" height="10" stroke="#D9C6A5" strokeWidth="1.5" />
        <circle cx="24" cy="20" r="1.4" fill="currentColor" />
      </svg>
    );
  }
  if (type === 'french') {
    return (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className={cls}>
        <rect x="5" y="4" width="26" height="28" stroke="currentColor" strokeWidth="1.5" />
        <line x1="18" y1="4" x2="18" y2="32" stroke="currentColor" strokeWidth="1.5" />
        <rect x="8" y="8" width="7" height="18" stroke="#D9C6A5" strokeWidth="1.3" />
        <rect x="21" y="8" width="7" height="18" stroke="#D9C6A5" strokeWidth="1.3" />
      </svg>
    );
  }
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className={cls}>
      <rect x="8" y="4" width="20" height="28" stroke="currentColor" strokeWidth="1.5" />
      <rect x="12" y="8" width="12" height="8" stroke="#D9C6A5" strokeWidth="1.3" />
      <rect x="12" y="20" width="12" height="8" stroke="#D9C6A5" strokeWidth="1.3" />
    </svg>
  );
}

export default function DoorsSection({ onSelectDoorType }) {
  return (
    <section
      id="doors"
      className="bg-white dark:bg-[#0F1420] py-20 lg:py-24 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6">
        <Reveal variant="left" className="text-center max-w-[580px] mx-auto mb-12">
          <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#D9C6A5] mb-2">
            Door Collection
          </p>
          <h2 className="font-heading text-[38px] sm:text-[46px] font-bold leading-[1.08] text-[#37415D] dark:text-white">
            Find Your Dream Door
          </h2>
          <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.75] text-[#555E75] dark:text-[#B4BED4]">
            Explore architectural entry, sliding patio, French double, and insulated panel door
            systems built to frame every threshold.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {DOOR_TYPES.map((door, idx) => (
              <Reveal key={door.id} variant="left" delay={idx * 90}>
                <Card className="p-0 shadow-[0_10px_28px_rgba(32,40,62,0.05)] hover:border-[#D9C6A5] dark:hover:border-[#D9C6A5] hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(32,40,62,0.1)] transition-all duration-300">
                  <button
                    type="button"
                    onClick={() => onSelectDoorType(door.label)}
                    className="group w-full p-7 sm:p-8 flex flex-col items-center justify-center gap-3 text-center cursor-pointer"
                  >
                    <div className="transition-transform duration-300 group-hover:scale-110">
                      <DoorIcon type={door.id} />
                    </div>
                    <span className="font-heading text-[15px] font-bold tracking-[0.06em] uppercase text-[#37415D] dark:text-white">
                      {door.label}
                    </span>
                  </button>
                </Card>
              </Reveal>
            ))}
          </div>

          <Reveal variant="left" delay={160} className="lg:col-span-7 relative">
            <div className="relative pt-3 pr-3">
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 w-24 h-24 border-t-[10px] border-r-[10px] border-[#434E6E] dark:border-[#D9C6A5]/80 pointer-events-none"
              />

              <div className="group relative aspect-[16/10.5] overflow-hidden bg-[#F7F8FA] dark:bg-[#1A2234] shadow-[0_18px_40px_rgba(32,40,62,0.12)]">
                <Image
                  src="/images/patio-glazing.jpg"
                  alt="Minimalist architectural glass patio doors opening onto stone terrace"
                  fill
                  sizes="(max-width: 1024px) 100vw, 650px"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                />

                <Button variant="gold" asChild className="group/tab absolute bottom-0 right-0 h-auto px-6 py-3.5">
                  <a href="#contact">
                    <span>VIEW MORE</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-200 group-hover/tab:translate-x-1"
                    />
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
