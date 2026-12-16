'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export default function Reveal({
  children,
  variant = 'left',
  delay = 0,
  className = '',
  as: Tag = 'div',
  once = false,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined';

    if (prefersReduced) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once && entry.boundingClientRect.top > window.innerHeight * 0.96) {
            setVisible(false);
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  const variantClass =
    variant === 'up'
      ? 'reveal-up'
      : variant === 'right'
        ? 'reveal-right'
        : variant === 'zoom'
          ? 'reveal-zoom'
          : variant === 'fade'
            ? 'reveal-fade'
            : 'reveal-left';

  return (
    <Tag
      ref={ref}
      style={delay && visible ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn('reveal-base', variantClass, visible && 'reveal-visible', className)}
    >
      {children}
    </Tag>
  );
}
