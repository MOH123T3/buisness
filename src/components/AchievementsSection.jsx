'use client';

import { useEffect, useRef, useState } from 'react';
import { Award, DoorOpen, Users } from 'lucide-react';
import { ACHIEVEMENTS, TESTIMONIALS } from '@/data/siteData';
import Reveal from '@/components/Reveal';
import { Card } from '@/components/ui/card';

const STAT_ICONS = [Award, Users, DoorOpen];

function AnimatedStatValue({ value }) {
  const match = /^(\d+)(.*)$/.exec(String(value).trim());
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : '';

  const ref = useRef(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (target === null) return;
    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined';
    if (prefersReduced) return;

    const node = ref.current;
    if (!node) return;

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();

        const duration = 1100;
        const start = performance.now();
        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(eased * target);
          setDisplay(`${current}${suffix}`);
          if (progress < 1) {
            rafId = requestAnimationFrame(step);
          }
        };
        rafId = requestAnimationFrame(step);
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, suffix]);

  return <span ref={ref}>{display}</span>;
}

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="bg-[#434E6E] dark:bg-[#141B2B] text-white py-20 lg:py-24 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6">
        <Reveal variant="left" className="grid lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-5">
            <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#D9C6A5] mb-2">
              About Our Company
            </p>
            <h2 className="font-heading text-[38px] sm:text-[46px] font-bold leading-[1.06] text-white">
              Our Achievements
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-[14px] sm:text-[15px] leading-[1.75] text-[#CBD2E3] max-w-[560px] lg:ml-auto">
              Over a decade of custom architectural window and door installations trusted by
              homeowners, builders, and residential architects across the region.
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-6">
            {ACHIEVEMENTS.map((stat, idx) => {
              const Icon = STAT_ICONS[idx % STAT_ICONS.length];
              return (
                <Reveal key={stat.id} variant="left" delay={idx * 100}>
                  <div className="group flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#525E80] dark:bg-[#1F2940] border border-white/10 dark:border-[#2E3954] flex items-center justify-center shrink-0 text-[#D9C6A5] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#D9C6A5]/50">
                      <Icon size={20} strokeWidth={1.75} />
                    </div>
                    <div>
                      <p className="font-heading text-[30px] font-bold leading-none tabular-nums text-white">
                        <AnimatedStatValue value={stat.value} />
                      </p>
                      <p className="text-[13px] text-[#CBD2E3] mt-1">{stat.label}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.id} variant="left" delay={130 + idx * 110}>
                <Card className="border-0 dark:border dark:border-[#2B354D] p-7 shadow-[0_14px_34px_rgba(14,20,36,0.2)] hover:-translate-y-1 transition-transform duration-300 h-full">
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-12 h-12 rounded-full bg-[#E3CCA3] text-[#2B334A] font-heading text-[16px] font-bold flex items-center justify-center shrink-0">
                      {item.initials}
                    </div>
                    <div>
                      <h3 className="font-heading text-[20px] font-bold leading-tight text-[#37415D] dark:text-white">
                        {item.name}
                      </h3>
                      <p className="text-[12px] text-[#555E75] dark:text-[#98A4BE]">{item.role}</p>
                    </div>
                  </div>
                  <p className="text-[13.5px] leading-[1.75] text-[#555E75] dark:text-[#B4BED4]">
                    {item.quote}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
