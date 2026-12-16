'use client';

import { useState } from 'react';
import Image from 'next/image';
import { WINDOW_TYPES } from '@/data/siteData';
import Reveal from '@/components/Reveal';
import { Card } from '@/components/ui/card';

function WindowIcon({ type }) {
  const cls = 'text-[#434E6E] dark:text-[#CBD2E3]';
  if (type === 'casement') {
    return (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className={cls}>
        <rect x="4" y="4" width="28" height="28" stroke="currentColor" strokeWidth="1.5" />
        <line x1="18" y1="4" x2="18" y2="32" stroke="currentColor" strokeWidth="1.5" />
        <path d="M18 6L28 18L18 30" stroke="#D9C6A5" strokeWidth="1.5" />
      </svg>
    );
  }
  if (type === 'fixed') {
    return (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className={cls}>
        <rect x="4" y="5" width="28" height="26" stroke="currentColor" strokeWidth="1.5" />
        <rect x="8" y="9" width="20" height="18" stroke="#D9C6A5" strokeWidth="1.5" />
        <line x1="12" y1="13" x2="17" y2="18" stroke="currentColor" strokeWidth="1.2" />
        <line x1="12" y1="18" x2="15" y2="21" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }
  if (type === 'awning') {
    return (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className={cls}>
        <rect x="4" y="5" width="28" height="26" stroke="currentColor" strokeWidth="1.5" />
        <line x1="4" y1="16" x2="32" y2="16" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 16L18 29L30 16" stroke="#D9C6A5" strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className={cls}>
      <rect x="5" y="4" width="26" height="28" stroke="currentColor" strokeWidth="1.5" />
      <line x1="5" y1="18" x2="31" y2="18" stroke="currentColor" strokeWidth="1.5" />
      <rect x="9" y="8" width="18" height="6" stroke="#D9C6A5" strokeWidth="1.3" />
      <rect x="9" y="22" width="18" height="6" stroke="#D9C6A5" strokeWidth="1.3" />
    </svg>
  );
}

export default function WindowsSection({ onSelectWindowType }) {
  const [activeType, setActiveType] = useState('casement');

  return (
    <section
      id="windows"
      className="bg-white dark:bg-[#0F1420] py-20 lg:py-24 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <Reveal variant="left" className="lg:col-span-5">
            <div className="group relative aspect-[4/4.4] overflow-hidden bg-[#F7F8FA] dark:bg-[#1A2234] shadow-[0_16px_38px_rgba(32,40,62,0.1)]">
              <Image
                src="/images/craft-joinery.jpg"
                alt="Precision thermally broken window profile and glass engineering"
                fill
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7 lg:pt-4">
            <Reveal variant="left" delay={80} className="lg:pl-8">
              <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#D9C6A5] mb-2">
                Window Collection
              </p>
              <h2 className="font-heading text-[38px] sm:text-[46px] font-bold leading-[1.08] text-[#37415D] dark:text-white">
                Explore Premium Windows
              </h2>
              <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.75] text-[#555E75] dark:text-[#B4BED4] max-w-[520px]">
                Select from architectural casement, panoramic fixed, weather-shedding awning, and
                classic double-hung assemblies crafted for quiet comfort.
              </p>
            </Reveal>

            <Reveal variant="left" delay={140} className="mt-8 lg:-ml-24 relative z-10">
              <Card className="shadow-[0_20px_50px_rgba(32,40,62,0.09)]">
                <div className="grid grid-cols-2 sm:grid-cols-3 divide-x divide-y divide-[#E5E8F0] dark:divide-[#2B354D]">
                  {WINDOW_TYPES.map((item) => {
                    const isActive = activeType === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveType(item.id);
                          onSelectWindowType(item.label);
                        }}
                        className={`group p-7 sm:p-8 flex flex-col items-center justify-center gap-3 text-center transition-all duration-200 cursor-pointer ${
                          isActive
                            ? 'bg-[#F8F6F1] dark:bg-[#253048]'
                            : 'bg-white dark:bg-[#1A2234] hover:bg-[#F8F9FB] dark:hover:bg-[#222C42]'
                        }`}
                      >
                        <div className="transition-transform duration-300 group-hover:scale-110">
                          <WindowIcon type={item.id} />
                        </div>
                        <span className="font-heading text-[15px] font-bold tracking-[0.06em] uppercase text-[#37415D] dark:text-white">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                  <div className="hidden sm:flex items-center justify-center p-8 text-[12px] text-[#6C7489] dark:text-[#98A4BE] bg-[#FAFBFD] dark:bg-[#151C2B]">
                    <span>Custom Sightlines</span>
                  </div>
                  <div className="hidden sm:flex items-center justify-center p-8 text-[12px] text-[#6C7489] dark:text-[#98A4BE] bg-[#FAFBFD] dark:bg-[#151C2B]">
                    <span>Triple Low-E Glass</span>
                  </div>
                </div>
              </Card>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
