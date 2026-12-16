'use client';

import { useState } from 'react';
import Image from 'next/image';
import { GALLERY_ITEMS, GALLERY_TABS } from '@/data/siteData';
import Reveal from '@/components/Reveal';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState('ALL');
  const [lightboxItem, setLightboxItem] = useState(null);

  const visibleItems =
    activeTab === 'ALL'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeTab);

  return (
    <section
      id="gallery"
      className="bg-white dark:bg-[#0F1420] py-16 lg:py-20 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6">
        <Reveal variant="left" className="text-center max-w-[540px] mx-auto mb-8">
          <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#D9C6A5] mb-2">
            Our Gallery
          </p>
          <h2 className="font-heading text-[38px] sm:text-[46px] font-bold leading-[1.08] text-[#37415D] dark:text-white">
            Choose Your Style
          </h2>
        </Reveal>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <Reveal variant="left" delay={80} className="flex justify-center mb-10">
            <TabsList aria-label="Filter gallery by window style">
              {GALLERY_TABS.map((tab) => (
                <TabsTrigger key={tab} value={tab}>
                  {tab}
                </TabsTrigger>
              ))}
            </TabsList>
          </Reveal>

          {activeTab === 'ALL' ? (
            <Reveal variant="left" delay={140}>
              <div
                key={activeTab}
                className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-modal"
              >
                <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {visibleItems.slice(0, 4).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      className="group relative aspect-[16/10] overflow-hidden bg-[#F7F8FA] dark:bg-[#1A2234] text-left cursor-pointer"
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-[#2B334A]/0 group-hover:bg-[#2B334A]/35 transition-colors duration-300 flex items-end p-4">
                        <span className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 text-white text-[13px] font-medium">
                          {item.title}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                {visibleItems[4] && (
                  <button
                    type="button"
                    onClick={() => setLightboxItem(visibleItems[4])}
                    className="group relative min-h-[260px] md:min-h-full overflow-hidden bg-[#F7F8FA] dark:bg-[#1A2234] text-left cursor-pointer"
                  >
                    <Image
                      src={visibleItems[4].image}
                      alt={visibleItems[4].title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#2B334A]/0 group-hover:bg-[#2B334A]/35 transition-colors duration-300 flex items-end p-5">
                      <span className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 text-white text-[14px] font-medium">
                        {visibleItems[4].title}
                      </span>
                    </div>
                  </button>
                )}
              </div>
            </Reveal>
          ) : (
            <div
              key={activeTab}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-modal"
            >
              {visibleItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group relative aspect-[16/10] overflow-hidden bg-[#F7F8FA] dark:bg-[#1A2234] text-left cursor-pointer"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#2B334A]/75 to-transparent">
                    <p className="text-[11px] uppercase tracking-wider text-[#D9C6A5] font-semibold">
                      {item.category}
                    </p>
                    <p className="text-[14px] font-medium text-white">{item.title}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </Tabs>
      </div>

      {/* shadcn/ui Dialog Lightbox */}
      <Dialog open={Boolean(lightboxItem)} onOpenChange={(open) => !open && setLightboxItem(null)}>
        <DialogContent className="p-0">
          {lightboxItem && (
            <>
              <div className="relative aspect-[16/10] bg-[#F7F8FA] dark:bg-[#141B2B]">
                <Image
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  fill
                  sizes="760px"
                  className="object-cover"
                />
              </div>
              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <DialogHeader>
                  <Badge className="self-start mb-1">{lightboxItem.category}</Badge>
                  <DialogTitle>{lightboxItem.title}</DialogTitle>
                  <DialogDescription className="sr-only">
                    Architectural preview for {lightboxItem.title}
                  </DialogDescription>
                </DialogHeader>
                <Button asChild>
                  <a href="#contact" onClick={() => setLightboxItem(null)}>
                    Request Quote
                  </a>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
