'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '@/data/siteData';
import Reveal from '@/components/Reveal';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function BlogSection() {
  const [activePost, setActivePost] = useState(null);

  return (
    <section
      id="blog"
      className="bg-white dark:bg-[#0F1420] py-20 lg:py-24 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6">
        <Reveal variant="left" className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#D9C6A5] mb-2">
              Latest Blog
            </p>
            <h2 className="font-heading text-[38px] sm:text-[46px] font-bold leading-[1.06] text-[#37415D] dark:text-white">
              Our Insights &amp; Articles
            </h2>
          </div>

          <Button
            variant="gold"
            asChild
            className="hover:-translate-y-0.5 self-start sm:self-auto"
          >
            <a href="#contact">VIEW ALL</a>
          </Button>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {BLOG_POSTS.map((post, idx) => (
            <Reveal key={post.id} variant="left" delay={idx * 105} className="flex">
              <Card className="group shadow-[0_10px_28px_rgba(32,40,62,0.06)] hover:-translate-y-1.5 hover:shadow-[0_18px_38px_rgba(32,40,62,0.12)] transition-all duration-300 flex flex-col w-full">
                <div className="relative aspect-[16/10] bg-[#F7F8FA] dark:bg-[#141B2B]">
                  <div className="relative w-full h-full overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <Badge className="absolute left-5 -bottom-3">{post.meta}</Badge>
                </div>

                <div className="p-6 pt-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading text-[22px] font-bold leading-[1.2] text-[#37415D] dark:text-white">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-[1.7] text-[#555E75] dark:text-[#B4BED4]">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-5">
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setActivePost(post)}
                      className="group/read h-auto p-0 text-[13px] font-semibold normal-case tracking-normal"
                    >
                      <ArrowRight
                        size={14}
                        className="text-[#D9C6A5] transition-transform duration-200 group-hover/read:translate-x-1"
                      />
                      <span>Read More</span>
                    </Button>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>

      {/* shadcn/ui Dialog Article Modal */}
      <Dialog open={Boolean(activePost)} onOpenChange={(open) => !open && setActivePost(null)}>
        <DialogContent className="max-w-[600px] p-0">
          {activePost && (
            <>
              <div className="relative aspect-[16/9]">
                <Image
                  src={activePost.image}
                  alt={activePost.title}
                  fill
                  sizes="600px"
                  className="object-cover"
                />
              </div>
              <div className="p-7">
                <DialogHeader>
                  <Badge className="self-start mb-2">{activePost.meta}</Badge>
                  <DialogTitle className="text-[28px]">{activePost.title}</DialogTitle>
                  <DialogDescription className="mt-3">{activePost.excerpt}</DialogDescription>
                </DialogHeader>
                <p className="mt-3 text-[14px] leading-[1.75] text-[#555E75] dark:text-[#B4BED4]">
                  Our project engineers evaluate climate exposure, acoustic attenuation requirements,
                  and sightline proportions before fabricating your custom window or door order.
                </p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
