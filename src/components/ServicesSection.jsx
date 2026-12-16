'use client';

import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import { SERVICES_CARDS } from '@/data/siteData';
import Reveal from '@/components/Reveal';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function ServicesSection({ onSelectService }) {
  return (
    <section
      id="services"
      className="bg-[#434E6E] dark:bg-[#141B2B] py-20 lg:py-24 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6">
        <Reveal variant="left" className="grid lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-5">
            <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#D9C6A5] mb-2">
              What We Do
            </p>
            <h2 className="font-heading text-[38px] sm:text-[46px] font-bold leading-[1.06] text-white">
              Services for You
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-[14px] sm:text-[15px] leading-[1.75] text-[#CBD2E3] max-w-[560px] lg:ml-auto">
              Comprehensive window replacement, custom door fabrication, and full-scale residential
              glazing installations managed by certified in-house technicians.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 pb-4">
          {SERVICES_CARDS.map((card, idx) => (
            <Reveal key={card.id} variant="left" delay={idx * 105} className="flex">
              <Card className="group relative border-0 dark:border dark:border-[#2B354D] text-center shadow-[0_14px_35px_rgba(14,20,36,0.2)] hover:-translate-y-1.5 hover:shadow-[0_22px_45px_rgba(14,20,36,0.28)] transition-all duration-300 flex flex-col w-full">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E5E8F0] dark:bg-[#232C42]">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="px-6 pt-7 pb-10 flex-1 flex flex-col items-center">
                  <h3 className="font-heading text-[21px] font-bold tracking-[0.03em] uppercase text-[#37415D] dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.7] text-[#555E75] dark:text-[#B4BED4]">
                    {card.description}
                  </p>
                </div>

                <Button
                  type="button"
                  variant="gold"
                  size="icon"
                  onClick={() => onSelectService(card.id)}
                  aria-label={`Explore ${card.title}`}
                  className="group/btn absolute left-1/2 -bottom-5 -translate-x-1/2 w-10 h-10 rounded-full shadow-md hover:scale-110"
                >
                  <ChevronRight
                    size={18}
                    className="transition-transform duration-200 group-hover/btn:translate-x-0.5"
                  />
                </Button>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
