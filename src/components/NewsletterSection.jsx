'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="bg-[#DEC7A0] dark:bg-[#192135] dark:border-y dark:border-[#2B354D] py-12 lg:py-14 overflow-hidden transition-colors duration-300">
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-6 items-center">
        <Reveal variant="left" className="lg:col-span-6">
          <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#434E6E] dark:text-[#D9C6A5] mb-1.5">
            Newsletter
          </p>
          <h2 className="font-heading text-[28px] sm:text-[34px] font-bold leading-[1.12] text-[#37415D] dark:text-white">
            Sign up for newsletter &amp; get latest news &amp; update
          </h2>
        </Reveal>

        <Reveal variant="left" delay={110} className="lg:col-span-6">
          {subscribed ? (
            <div className="inline-flex items-center gap-2.5 bg-white dark:bg-[#1A2234] px-5 py-3.5 text-[14px] font-medium text-[#2B334A] dark:text-white shadow-sm animate-fade-modal">
              <Check size={16} className="text-[#434E6E] dark:text-[#D9C6A5]" />
              <span>Thank you! You are subscribed to Janelas updates.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row bg-white dark:bg-[#0F1420] dark:border dark:border-[#2B354D] p-1.5 shadow-[0_10px_25px_rgba(43,51,74,0.08)]"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <Input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address..."
                className="flex-1 border-0 bg-transparent px-4 py-3 h-auto text-[14px] focus:ring-0"
              />
              <Button
                type="submit"
                className="px-7 py-3 h-auto bg-[#D9C6A5] sm:bg-[#434E6E] dark:bg-[#D9C6A5] text-[#2B334A] sm:text-white dark:text-[#1A2234] hover:bg-[#2B334A] hover:text-white dark:hover:bg-[#E3CCA3] shrink-0"
              >
                SUBSCRIBE
              </Button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
