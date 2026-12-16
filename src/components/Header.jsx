'use client';

import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { BRAND, NAV_ITEMS } from '@/data/siteData';
import SocialLinks from '@/components/SocialLinks';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

export function JanelasLogo({ dark = false }) {
  const accent = '#D9C6A5';
  const strokeClass = dark ? 'text-white' : 'text-[#434E6E] dark:text-white';
  return (
    <div className="inline-flex items-center gap-3">
      <svg
        width="34"
        height="36"
        viewBox="0 0 34 36"
        fill="none"
        aria-hidden="true"
        className={strokeClass}
      >
        <rect x="2" y="2" width="30" height="32" stroke="currentColor" strokeWidth="2" />
        <line x1="17" y1="2" x2="17" y2="34" stroke="currentColor" strokeWidth="1.75" />
        <line x1="2" y1="18" x2="32" y2="18" stroke="currentColor" strokeWidth="1.75" />
        <rect x="20" y="5" width="9" height="10" fill={accent} />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-heading text-[24px] font-bold tracking-tight ${
            dark ? 'text-white' : 'text-[#2B334A] dark:text-white'
          }`}
        >
          {BRAND.name}
        </span>
        <span
          className={`text-[10px] tracking-[0.14em] uppercase mt-0.5 ${
            dark ? 'text-white/75' : 'text-[#6C7489] dark:text-[#B4BED4]'
          }`}
        >
          {BRAND.subtitle}
        </span>
      </div>
    </div>
  );
}

export default function Header({ onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = query.toLowerCase();
    setSearchOpen(false);
    if (q.includes('door')) {
      document.getElementById('doors')?.scrollIntoView({ behavior: 'smooth' });
    } else if (q.includes('window')) {
      document.getElementById('windows')?.scrollIntoView({ behavior: 'smooth' });
    } else if (q.includes('powder') || q.includes('coat') || q.includes('finish')) {
      document.getElementById('powder-coating')?.scrollIntoView({ behavior: 'smooth' });
    } else if (q.includes('blog') || q.includes('article')) {
      document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="relative z-40 bg-[#434E6E] dark:bg-[#141B2B] pt-0 lg:pt-6 transition-colors duration-300">
      <div className="max-w-[1170px] mx-auto lg:px-4">
        {/* Desktop Floating Split Bar matching Janelas Header */}
        <div className="flex items-stretch bg-white dark:bg-[#1A2234] shadow-[0_10px_30px_rgba(20,27,45,0.18)]">
          {/* Left White Logo Block spanning both rows */}
          <a
            href="#home"
            className="flex items-center justify-center bg-white dark:bg-[#1A2234] px-5 sm:px-7 py-3.5 lg:py-0 shrink-0 border-r border-[#E5E8F0] dark:border-[#2B354D] transition-colors"
          >
            <JanelasLogo />
          </a>

          {/* Right Stacked Topbar + Champagne Gold Navbar */}
          <div className="flex-1 flex flex-col min-w-0">
            {/* Top Dark Slate Contact Strip */}
            <div className="hidden lg:flex items-center justify-between bg-[#5D647E] dark:bg-[#101624] text-white/90 px-6 h-10 text-[12px]">
              <div className="flex items-center gap-6">
                <a
                  href="#location"
                  className="inline-flex items-center gap-1.5 hover:text-[#D9C6A5] transition-colors"
                >
                  <MapPin size={13} className="text-[#D9C6A5]" />
                  <span>{BRAND.address}</span>
                </a>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#D9C6A5] transition-colors"
                >
                  <Mail size={13} className="text-[#D9C6A5]" />
                  <span>{BRAND.email}</span>
                </a>
              </div>

              <SocialLinks size={13} />
            </div>

            {/* Main Champagne Gold Navigation Bar */}
            <div className="flex items-center justify-between bg-[#D9C6A5] dark:bg-[#1E273B] dark:border-t dark:border-[#2D3852] px-4 sm:px-6 h-16 lg:h-[58px] transition-colors">
              <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="nav-underline inline-flex items-center gap-1 text-[14px] font-medium text-[#2B334A] dark:text-[#F3F5FA] hover:text-[#434E6E] dark:hover:text-[#D9C6A5] transition-colors"
                  >
                    <span>{item.label}</span>
                    {item.hasDropdown && <ChevronDown size={13} className="opacity-70" />}
                  </a>
                ))}
              </nav>

              <div className="flex items-center gap-2.5 ml-auto">
                <Button
                  type="button"
                  size="icon"
                  onClick={onToggleTheme}
                  aria-label="Toggle dark mode"
                  title="Toggle dark mode"
                  className="rounded-full bg-[#434E6E] dark:bg-[#2B354D] text-white dark:text-[#D9C6A5] hover:bg-[#2B334A] dark:hover:bg-[#D9C6A5] dark:hover:text-[#1A2234] hover:scale-105"
                >
                  <Sun size={15} className="hidden dark:block" />
                  <Moon size={15} className="block dark:hidden" />
                </Button>

                <Button
                  type="button"
                  size="icon"
                  onClick={() => setSearchOpen((v) => !v)}
                  aria-label="Search site"
                  className="rounded-full hover:scale-105"
                >
                  <Search size={15} />
                </Button>

                <a
                  href="#contact"
                  className="group hidden sm:inline-flex items-center gap-2 pl-4 ml-1 border-l border-[#2B334A]/20 dark:border-white/15 text-[12px] font-bold tracking-[0.06em] uppercase text-[#2B334A] dark:text-[#D9C6A5] hover:text-[#434E6E] dark:hover:text-white transition-colors"
                >
                  <span>MAKE AN ORDER</span>
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </a>

                <Button
                  type="button"
                  size="icon"
                  onClick={() => setMenuOpen((v) => !v)}
                  aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  aria-expanded={menuOpen}
                  className="lg:hidden rounded-none bg-[#434E6E] dark:bg-[#2B354D] text-white"
                >
                  {menuOpen ? <X size={18} /> : <Menu size={18} />}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Inline Search Popover */}
        {searchOpen && (
          <form
            onSubmit={handleSearchSubmit}
            className="bg-white dark:bg-[#1A2234] border-t border-[#E5E8F0] dark:border-[#2B354D] px-5 py-3 flex items-center gap-3 shadow-md animate-fade-modal"
          >
            <Search size={16} className="text-[#6C7489] dark:text-[#B4BED4] shrink-0" />
            <Input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search windows, doors, powder coating, or articles..."
              className="flex-1 border-0 bg-transparent px-0 h-9 shadow-none focus:ring-0"
              autoFocus
            />
            <Button type="submit" size="sm">
              Go
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className="h-8 w-8"
            >
              <X size={16} />
            </Button>
          </form>
        )}

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="lg:hidden bg-white dark:bg-[#1A2234] border-t border-[#E5E8F0] dark:border-[#2B354D] px-5 py-4 shadow-lg animate-fade-modal">
            <nav className="flex flex-col divide-y divide-[#E5E8F0] dark:divide-[#2B354D]">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 text-[15px] font-medium text-[#2B334A] dark:text-white flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <ArrowRight size={14} className="text-[#6C7489] dark:text-[#D9C6A5]" />
                </a>
              ))}
            </nav>
            <Separator className="my-4" />
            <div className="space-y-2 text-[13px] text-[#6C7489] dark:text-[#B4BED4]">
              <a
                href="#location"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 hover:text-[#2B334A] dark:hover:text-white transition-colors"
              >
                <MapPin size={14} className="text-[#434E6E] dark:text-[#D9C6A5]" />
                <span>{BRAND.address}</span>
              </a>
              <p className="flex items-center gap-2">
                <Mail size={14} className="text-[#434E6E] dark:text-[#D9C6A5]" />
                <span>{BRAND.email}</span>
              </p>
              <Button variant="gold" asChild className="mt-3 w-full">
                <a href="#contact" onClick={() => setMenuOpen(false)}>
                  <span>MAKE AN ORDER</span>
                  <ArrowRight size={14} />
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
