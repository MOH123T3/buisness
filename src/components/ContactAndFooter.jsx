'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { BRAND, PARTNER_LOGOS } from '@/data/siteData';
import { JanelasLogo } from '@/components/Header';
import Reveal from '@/components/Reveal';
import SocialLinks from '@/components/SocialLinks';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

const FOOTER_QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Windows', href: '#windows' },
  { label: 'Doors', href: '#doors' },
  { label: 'Gallery', href: '#gallery' },
];

const FOOTER_SOLUTIONS = [
  { label: 'Architectural Windows', href: '#windows' },
  { label: 'Custom Entry & Patio Doors', href: '#doors' },
  { label: 'Powder Coating Services', href: '#powder-coating' },
  { label: 'Planning & Projects', href: '#services' },
  { label: 'Insights & Articles', href: '#blog' },
  { label: 'Request Free Quote', href: '#contact' },
];

export default function ContactAndFooter({
  subjectValue,
  onSubjectChange,
  submitted,
  onSubmittedChange,
}) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    message: '',
  });
  const [mapView, setMapView] = useState('roadmap');
  const [copiedAddress, setCopiedAddress] = useState(false);

  const encodedAddress = encodeURIComponent(BRAND.address);
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodedAddress}&t=${
    mapView === 'satellite' ? 'k' : ''
  }&z=14&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.address);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim()) return;
    onSubmittedChange(true);
  };

  return (
    <>
      {/* Contact Section + Map Location + Partner Strip */}
      <section
        id="contact"
        className="bg-white dark:bg-[#0F1420] pt-4 pb-16 lg:pb-20 overflow-hidden transition-colors duration-300"
      >
        <div className="max-w-[1170px] mx-auto px-4 sm:px-6">
          <Reveal variant="left" className="text-center max-w-[540px] mx-auto mb-12">
            <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#D9C6A5] mb-2">
              Contact Us
            </p>
            <h2 className="font-heading text-[38px] sm:text-[46px] font-bold leading-[1.08] text-[#37415D] dark:text-white">
              Do You Have Any Questions? We&apos;ll Be Happy To Assist!
            </h2>
          </Reveal>

          {/* Centered Split Contact Box */}
          <Reveal variant="left" delay={95}>
            <Card className="grid lg:grid-cols-12 border-0 dark:border dark:border-[#2B354D] shadow-[0_20px_50px_rgba(32,40,62,0.1)] overflow-hidden">
              <div className="lg:col-span-5 relative min-h-[340px] bg-[#E5E8F0] dark:bg-[#141B2B] group overflow-hidden">
                <Image
                  src="/images/custom-doors.jpg"
                  alt="Janelas architectural showroom entryway"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />

                <Card className="absolute left-5 right-5 bottom-5 border-0 dark:border dark:border-[#2B354D] p-5 shadow-[0_12px_30px_rgba(32,40,62,0.14)] space-y-3.5">
                  <a href="#location" className="flex items-start gap-3 group/addr">
                    <div className="w-8 h-8 rounded-full bg-[#E3CCA3]/50 dark:bg-[#D9C6A5]/20 text-[#434E6E] dark:text-[#D9C6A5] flex items-center justify-center shrink-0 transition-colors group-hover/addr:bg-[#D9C6A5] dark:group-hover/addr:text-[#1A2234]">
                      <MapPin size={15} />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#6C7489] dark:text-[#98A4BE]">
                        Visit Us
                      </p>
                      <p className="text-[13px] font-medium text-[#2B334A] dark:text-white group-hover/addr:text-[#434E6E] dark:group-hover/addr:text-[#D9C6A5] transition-colors">
                        {BRAND.address}
                      </p>
                    </div>
                  </a>

                  <Separator />

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#E3CCA3]/50 dark:bg-[#D9C6A5]/20 text-[#434E6E] dark:text-[#D9C6A5] flex items-center justify-center shrink-0">
                      <Phone size={15} />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#6C7489] dark:text-[#98A4BE]">
                        Call Us
                      </p>
                      <a
                        href={`tel:${BRAND.phone.replace(/[^+\d]/g, '')}`}
                        className="text-[13px] font-medium text-[#2B334A] dark:text-white tabular-nums hover:text-[#434E6E] dark:hover:text-[#D9C6A5]"
                      >
                        {BRAND.phone}
                      </a>
                    </div>
                  </div>
                </Card>
              </div>

              <div className="lg:col-span-7 bg-[#DEC7A0] dark:bg-[#1A2234] p-7 sm:p-10">
                {submitted ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-10 bg-white/85 dark:bg-[#0F1420] dark:border dark:border-[#2B354D] px-6 animate-fade-modal">
                    <CheckCircle2 size={34} className="text-[#434E6E] dark:text-[#D9C6A5] mb-3" />
                    <h3 className="font-heading text-[26px] font-bold text-[#2B334A] dark:text-white">
                      Message Received
                    </h3>
                    <p className="mt-2 text-[14px] text-[#6C7489] dark:text-[#B4BED4] max-w-[380px]">
                      Thank you, {form.fullName}. Our team will follow up at {form.email} shortly.
                    </p>
                    <Button
                      type="button"
                      onClick={() => {
                        onSubmittedChange(false);
                        setForm({ fullName: '', phone: '', email: '', message: '' });
                        onSubjectChange('');
                      }}
                      className="mt-5"
                    >
                      Send Another
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Input
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Full Name"
                        aria-label="Full Name"
                      />
                      <Input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="Phone Number"
                        aria-label="Phone Number"
                      />
                      <Input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="Email Address"
                        aria-label="Email Address"
                      />
                      <Input
                        type="text"
                        value={subjectValue}
                        onChange={(e) => onSubjectChange(e.target.value)}
                        placeholder="Subject"
                        aria-label="Subject"
                      />
                    </div>

                    <Textarea
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Message"
                      aria-label="Message"
                    />

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full text-[13px] hover:shadow-[0_10px_24px_rgba(32,40,62,0.2)]"
                    >
                      Send Message
                    </Button>
                  </form>
                )}
              </div>
            </Card>
          </Reveal>

          {/* Interactive Showroom Map Location */}
          <Reveal variant="left" delay={110}>
            <Card className="mt-12 shadow-[0_18px_45px_rgba(32,40,62,0.08)] overflow-hidden">
              <div
                id="location"
                className="bg-[#434E6E] dark:bg-[#141B2B] text-white px-6 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                <div className="flex items-start sm:items-center gap-4">
                  <div className="relative w-11 h-11 rounded-full bg-[#D9C6A5] text-[#2B334A] flex items-center justify-center shrink-0">
                    <span
                      aria-hidden="true"
                      className="animate-pin-ripple absolute inset-0 rounded-full border-2 border-[#D9C6A5]"
                    />
                    <MapPin size={19} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#D9C6A5]">
                      Showroom Map Location
                    </p>
                    <h3 className="font-heading text-[24px] sm:text-[26px] font-bold leading-tight text-white">
                      {BRAND.address}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-[12px] text-[#CBD2E3]">
                      <Clock size={12} className="text-[#D9C6A5]" />
                      <span>Mon – Sat · 9:00 AM – 6:00 PM</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div
                    role="group"
                    aria-label="Map layer view"
                    className="inline-flex bg-[#37415D] dark:bg-[#0F1420] p-1 border border-white/10"
                  >
                    <button
                      type="button"
                      onClick={() => setMapView('roadmap')}
                      className={`px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                        mapView === 'roadmap'
                          ? 'bg-[#D9C6A5] text-[#2B334A]'
                          : 'text-[#CBD2E3] hover:text-white'
                      }`}
                    >
                      Map
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapView('satellite')}
                      className={`px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                        mapView === 'satellite'
                          ? 'bg-[#D9C6A5] text-[#2B334A]'
                          : 'text-[#CBD2E3] hover:text-white'
                      }`}
                    >
                      Satellite
                    </button>
                  </div>

                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={handleCopyAddress}
                  >
                    {copiedAddress ? (
                      <Check size={13} className="text-[#D9C6A5]" />
                    ) : (
                      <Copy size={13} />
                    )}
                    <span>{copiedAddress ? 'Copied' : 'Copy Address'}</span>
                  </Button>

                  <Button variant="gold" size="sm" asChild>
                    <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
                      <Navigation size={13} />
                      <span>Get Directions</span>
                      <ExternalLink size={12} />
                    </a>
                  </Button>
                </div>
              </div>

              <div className="relative h-[340px] sm:h-[380px] bg-[#E5E8F0] dark:bg-[#141B2B]">
                <iframe
                  title={`Map location for ${BRAND.address}`}
                  src={mapEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Card>
          </Reveal>

          {/* 5 Monochrome Partner Logos */}
          <Reveal
            variant="left"
            delay={90}
            className="mt-16 pt-10 border-t border-[#E5E8F0] dark:border-[#2B354D] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-center justify-items-center"
          >
            {PARTNER_LOGOS.map((logo) => (
              <div
                key={logo.id}
                className="group flex flex-col items-center gap-1.5 text-[#8A92A6] dark:text-[#8E99B2] opacity-75 hover:opacity-100 hover:-translate-y-0.5 transition-all duration-200"
              >
                <div className="w-8 h-8 border border-[#8A92A6]/60 dark:border-[#8E99B2]/40 flex items-center justify-center group-hover:border-[#434E6E] dark:group-hover:border-[#D9C6A5] transition-colors">
                  <div className="w-3.5 h-3.5 border border-[#8A92A6] dark:border-[#8E99B2]/70 group-hover:border-[#D9C6A5] transition-colors" />
                </div>
                <span className="font-heading text-[13px] font-bold tracking-[0.18em]">
                  {logo.name}
                </span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Full Info Footer + Bottom Copyright Strip */}
      <footer className="bg-[#37415D] dark:bg-[#0B0F19] text-white border-t border-white/10 dark:border-[#1E273B] overflow-hidden transition-colors duration-300">
        <div className="max-w-[1170px] mx-auto px-4 sm:px-6 pt-14 pb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
            <Reveal variant="left" delay={0} className="lg:col-span-4 space-y-5">
              <a href="#home" className="inline-flex">
                <JanelasLogo dark />
              </a>
              <p className="text-[13.5px] leading-[1.75] text-[#CBD2E3] max-w-[330px]">
                Architectural window systems and bespoke entry doors crafted for natural daylight,
                thermal efficiency, and quiet residential security across Los Angeles.
              </p>
              <div className="pt-1">
                <SocialLinks size={15} />
              </div>
            </Reveal>

            <Reveal variant="left" delay={80} className="lg:col-span-2">
              <h3 className="font-heading text-[18px] font-bold uppercase tracking-[0.06em] text-[#D9C6A5] mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-[#CBD2E3]">
                {FOOTER_QUICK_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-1.5 hover:text-[#D9C6A5] transition-colors"
                    >
                      <ArrowRight size={12} className="text-[#D9C6A5]/70" />
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal variant="left" delay={140} className="lg:col-span-3">
              <h3 className="font-heading text-[18px] font-bold uppercase tracking-[0.06em] text-[#D9C6A5] mb-4">
                Solutions
              </h3>
              <ul className="space-y-2.5 text-[13.5px] text-[#CBD2E3]">
                {FOOTER_SOLUTIONS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="inline-flex items-center gap-1.5 hover:text-[#D9C6A5] transition-colors"
                    >
                      <ArrowRight size={12} className="text-[#D9C6A5]/70" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal variant="left" delay={200} className="lg:col-span-3">
              <h3 className="font-heading text-[18px] font-bold uppercase tracking-[0.06em] text-[#D9C6A5] mb-4">
                Showroom Info
              </h3>
              <ul className="space-y-3.5 text-[13.5px] text-[#CBD2E3]">
                <li>
                  <a
                    href="#location"
                    className="flex items-start gap-2.5 hover:text-[#D9C6A5] transition-colors"
                  >
                    <MapPin size={15} className="text-[#D9C6A5] shrink-0 mt-0.5" />
                    <span>{BRAND.address}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${BRAND.phone.replace(/[^+\d]/g, '')}`}
                    className="flex items-center gap-2.5 tabular-nums hover:text-[#D9C6A5] transition-colors"
                  >
                    <Phone size={15} className="text-[#D9C6A5] shrink-0" />
                    <span>{BRAND.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="flex items-center gap-2.5 hover:text-[#D9C6A5] transition-colors"
                  >
                    <Mail size={15} className="text-[#D9C6A5] shrink-0" />
                    <span>{BRAND.email}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock size={15} className="text-[#D9C6A5] shrink-0 mt-0.5" />
                  <div>
                    <p>Mon – Sat: 9:00 AM – 6:00 PM</p>
                    <p className="text-[12px] text-[#98A4BE]">Sun: By Appointment</p>
                  </div>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>

        <div className="bg-[#2D364F] dark:bg-[#070A12] border-t border-white/10">
          <div className="max-w-[1170px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-white/75">
            <p>{BRAND.copyright}</p>
            <div className="flex items-center gap-5">
              <a href="#location" className="hover:text-[#D9C6A5] transition-colors">
                Showroom Map
              </a>
              <a href="#contact" className="hover:text-[#D9C6A5] transition-colors">
                Free Estimate
              </a>
              <a href="#about" className="hover:text-[#D9C6A5] transition-colors">
                About Janelas
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
