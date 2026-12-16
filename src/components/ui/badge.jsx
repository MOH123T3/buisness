import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors',
  {
    variants: {
      variant: {
        gold: 'bg-[#DEC7A0] text-[#2B334A]',
        navy: 'bg-[#434E6E] text-white',
        outline: 'border border-[#D9C6A5]/40 text-[#D9C6A5] bg-transparent',
        subtle: 'bg-white/15 text-white border border-white/25',
      },
    },
    defaultVariants: {
      variant: 'gold',
    },
  }
);

export function Badge({ className, variant, ...props }) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { badgeVariants };
