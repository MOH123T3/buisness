import Image from 'next/image';
import { Award, ShieldCheck, Sliders, Wrench } from 'lucide-react';
import { ABOUT_FEATURES } from '@/data/siteData';
import Reveal from '@/components/Reveal';
import { Card } from '@/components/ui/card';

const ICONS = [Award, ShieldCheck, Sliders, Wrench];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-white dark:bg-[#0F1420] py-20 lg:py-24 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left Image with overlapping Champagne Gold backdrop block */}
        <Reveal variant="left" className="lg:col-span-6 relative">
          <div className="relative max-w-[490px] mx-auto pt-10 pl-8 sm:pt-12 sm:pl-12 pb-6">
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 w-44 h-48 sm:w-52 sm:h-56 bg-[#E3CCA3] dark:bg-[#D9C6A5]/25"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-4 w-36 h-36 border border-[#D9C6A5] dark:border-[#D9C6A5]/45"
            />

            <div className="group relative z-10 aspect-[4/3.6] overflow-hidden shadow-[0_18px_45px_rgba(32,40,62,0.14)] bg-[#F7F8FA] dark:bg-[#1A2234]">
              <Image
                src="/images/custom-doors.jpg"
                alt="Custom white oak and bronze architectural doors in a warm stone facade"
                fill
                sizes="(max-width: 1024px) 100vw, 490px"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
              />
            </div>
          </div>
        </Reveal>

        {/* Right Copy & 4 Horizontal Feature Bars */}
        <div className="lg:col-span-6">
          <Reveal variant="left" delay={80}>
            <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#D9C6A5] mb-2">
              About Us
            </p>
            <h2 className="font-heading text-[38px] sm:text-[46px] font-bold leading-[1.08] text-[#37415D] dark:text-white">
              A Trendy Doors for Trendy Home
            </h2>
            <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.75] text-[#555E75] dark:text-[#B4BED4]">
              We combine precision European profile engineering with custom residential craftsmanship.
              From slim-frame patio doors to airtight architectural windows, every opening is tailored
              to enhance light, security, and thermal efficiency.
            </p>
          </Reveal>

          <div className="mt-7 space-y-3">
            {ABOUT_FEATURES.map((item, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <Reveal key={item.id} variant="left" delay={idx * 95}>
                  <Card className="group flex items-center gap-4 px-4 py-3.5 shadow-[0_6px_22px_rgba(43,51,74,0.05)] hover:border-[#D9C6A5] dark:hover:border-[#D9C6A5] hover:translate-x-1.5 hover:shadow-[0_12px_28px_rgba(43,51,74,0.09)] transition-all duration-300">
                    <div className="w-10 h-10 rounded-full bg-[#E3CCA3]/45 dark:bg-[#D9C6A5]/15 text-[#434E6E] dark:text-[#D9C6A5] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#D9C6A5] dark:group-hover:text-[#1A2234]">
                      <Icon size={18} strokeWidth={1.75} />
                    </div>
                    <div>
                      <h3 className="font-heading text-[19px] font-bold text-[#37415D] dark:text-white leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-[13.5px] leading-[1.6] text-[#555E75] dark:text-[#B4BED4] mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
