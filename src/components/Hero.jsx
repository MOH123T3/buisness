import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[#434E6E] dark:bg-[#141B2B] text-white overflow-hidden pt-12 pb-20 lg:pt-16 lg:pb-24 transition-colors duration-300"
    >
      {/* Decorative diagonal hatch block bottom-left */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute left-0 bottom-0 w-44 h-24 hatch-pattern-light opacity-50 pointer-events-none"
      />

      <div className="max-w-[1170px] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Headline Column */}
        <div className="lg:col-span-6 max-w-[500px]">
          <p
            style={{ animationDelay: '60ms' }}
            className="animate-hero-item text-[12px] font-bold uppercase tracking-[0.22em] text-[#D9C6A5] mb-3"
          >
            Quality In Every Window
          </p>
          <h1
            style={{ animationDelay: '150ms' }}
            className="animate-hero-item font-heading text-[48px] sm:text-[58px] lg:text-[66px] font-bold leading-[1.03] text-white"
          >
            The Futurist Windows &amp; Doors
          </h1>
          <p
            style={{ animationDelay: '240ms' }}
            className="animate-hero-item mt-5 text-[15px] leading-[1.75] text-[#CBD2E3] max-w-[440px]"
          >
            We design, fabricate, and install architectural windows and custom entry doors that
            bring natural daylight, quiet acoustics, and lasting security to modern homes.
          </p>

          <div style={{ animationDelay: '330ms' }} className="animate-hero-item mt-8">
            <Button
              variant="gold"
              size="lg"
              asChild
              className="group hover:-translate-y-0.5 hover:shadow-[0_10px_25px_rgba(14,20,36,0.28)]"
            >
              <a href="#services">
                <span>OUR SERVICES</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </Button>
          </div>
        </div>

        {/* Right Framed Hero Photo with Janelas Geometric Accents */}
        <div className="lg:col-span-6 relative">
          <div className="relative mx-auto max-w-[520px] lg:ml-auto p-3 sm:p-4">
            <div
              aria-hidden="true"
              className="animate-float-subtle absolute -top-2 right-0 w-36 h-36 hatch-pattern-light opacity-70 pointer-events-none"
            />
            <div
              aria-hidden="true"
              style={{ animationDelay: '1.5s' }}
              className="animate-float-subtle absolute bottom-0 right-2 w-44 h-12 hatch-pattern-gold pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-0 w-44 h-44 border-l-2 border-b-2 border-white/60 pointer-events-none"
            />

            <div className="animate-hero-photo group relative z-10 aspect-[4/3.6] overflow-hidden shadow-[0_22px_50px_rgba(14,20,36,0.38)] bg-[#37415D]">
              <Image
                src="/images/hero-windows.jpg"
                alt="Modern sunlit living room with floor-to-ceiling architectural windows"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
