'use client';

import { useState } from 'react';
import { ArrowRight, Check, Layers, Palette, ShieldCheck, Sparkles } from 'lucide-react';
import { POWDER_COATING_FEATURES, POWDER_COATING_FINISHES } from '@/data/siteData';
import Reveal from '@/components/Reveal';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

const FEATURE_ICONS = [ShieldCheck, Sparkles, Layers, Palette];

export default function PowderCoatingSection({ onSelectCoating }) {
  const [selectedFinish, setSelectedFinish] = useState(POWDER_COATING_FINISHES[0]);

  return (
    <section
      id="powder-coating"
      className="bg-[#F7F8FA] dark:bg-[#131926] py-20 lg:py-24 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy & 4 Coating Capability Cards */}
          <div className="lg:col-span-6">
            <Reveal variant="left">
              <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#D9C6A5] mb-2">
                Powder Coating
              </p>
              <h2 className="font-heading text-[38px] sm:text-[46px] font-bold leading-[1.08] text-[#37415D] dark:text-white">
                Architectural Powder Coating Studio
              </h2>
              <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.75] text-[#555E75] dark:text-[#B4BED4]">
                Every Janelas window frame, door extrusion, and hardware assembly can be finished in
                our climate-controlled electrostatic powder coating line for enduring coastal
                protection and exact architectural color harmony.
              </p>
            </Reveal>

            <div className="mt-7 space-y-3">
              {POWDER_COATING_FEATURES.map((item, idx) => {
                const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
                return (
                  <Reveal key={item.id} variant="left" delay={idx * 90}>
                    <Card className="group flex items-center gap-4 px-4 py-3.5 shadow-[0_6px_22px_rgba(43,51,74,0.05)] hover:border-[#D9C6A5] dark:hover:border-[#D9C6A5] hover:translate-x-1.5 transition-all duration-300">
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

          {/* Right Interactive Finish Preview & Swatch Selector */}
          <Reveal variant="left" delay={140} className="lg:col-span-6">
            <Card className="shadow-[0_20px_50px_rgba(32,40,62,0.1)] p-6 sm:p-8">
              <div
                style={{ backgroundColor: selectedFinish.hex }}
                className="relative p-6 sm:p-7 transition-colors duration-300 overflow-hidden shadow-inner"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/25 pointer-events-none"
                />

                <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6 min-h-[175px]">
                  <div className="space-y-1.5">
                    <Badge
                      variant="subtle"
                      className={
                        selectedFinish.lightText
                          ? 'bg-white/15 text-white border-white/25'
                          : 'bg-[#2B334A]/10 text-[#2B334A] border-[#2B334A]/20'
                      }
                    >
                      {selectedFinish.grade}
                    </Badge>
                    <h3
                      className={`font-heading text-[28px] sm:text-[32px] font-bold leading-tight ${
                        selectedFinish.lightText ? 'text-white' : 'text-[#2B334A]'
                      }`}
                    >
                      {selectedFinish.name}
                    </h3>
                    <p
                      className={`text-[12px] font-medium tracking-[0.1em] uppercase ${
                        selectedFinish.lightText ? 'text-white/80' : 'text-[#37415D]/80'
                      }`}
                    >
                      {selectedFinish.code}
                    </p>
                  </div>

                  <svg
                    width="82"
                    height="82"
                    viewBox="0 0 82 82"
                    fill="none"
                    aria-hidden="true"
                    className={`shrink-0 opacity-85 ${
                      selectedFinish.lightText ? 'text-white' : 'text-[#2B334A]'
                    }`}
                  >
                    <rect x="4" y="4" width="74" height="74" stroke="currentColor" strokeWidth="3" />
                    <rect x="13" y="13" width="56" height="56" stroke="currentColor" strokeWidth="1.5" />
                    <line x1="41" y1="4" x2="41" y2="78" stroke="currentColor" strokeWidth="2" />
                    <line x1="4" y1="41" x2="78" y2="41" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#37415D] dark:text-white">
                    Signature Powder Finishes
                  </p>
                  <span className="text-[12px] text-[#555E75] dark:text-[#98A4BE]">
                    Click to preview
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {POWDER_COATING_FINISHES.map((finish) => {
                    const active = finish.id === selectedFinish.id;
                    return (
                      <button
                        key={finish.id}
                        type="button"
                        onClick={() => setSelectedFinish(finish)}
                        className={`group flex items-center gap-2.5 p-2.5 border text-left transition-all duration-200 cursor-pointer ${
                          active
                            ? 'border-[#434E6E] dark:border-[#D9C6A5] bg-[#F8F6F1] dark:bg-[#232C42] shadow-sm'
                            : 'border-[#E5E8F0] dark:border-[#2B354D] bg-white dark:bg-[#141B2B] hover:border-[#D9C6A5]'
                        }`}
                      >
                        <span
                          style={{ backgroundColor: finish.hex }}
                          className="w-7 h-7 rounded-full border border-black/15 dark:border-white/20 shrink-0 flex items-center justify-center transition-transform duration-200 group-hover:scale-105"
                        >
                          {active && (
                            <Check
                              size={13}
                              strokeWidth={2.5}
                              className={finish.lightText ? 'text-white' : 'text-[#2B334A]'}
                            />
                          )}
                        </span>
                        <span className="text-[12px] font-medium leading-tight text-[#37415D] dark:text-[#F3F5FA]">
                          {finish.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <Separator className="my-6" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-[13px] text-[#555E75] dark:text-[#B4BED4]">
                  Custom RAL colors &amp; matte/metallic textures available on request.
                </p>
                <Button
                  type="button"
                  onClick={() => onSelectCoating(selectedFinish.name)}
                  className="group shrink-0"
                >
                  <span>Request Coating Quote</span>
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Button>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
