import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap text-[12px] font-bold uppercase tracking-[0.08em] transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-[#434E6E] text-white hover:bg-[#2B334A] dark:bg-[#D9C6A5] dark:text-[#1A2234] dark:hover:bg-[#E3CCA3]',
        gold: 'bg-[#D9C6A5] text-[#2B334A] hover:bg-[#E3CCA3]',
        navy: 'bg-[#434E6E] text-white hover:bg-[#2B334A]',
        secondary:
          'bg-[#525E80] text-white hover:bg-[#5D647E] dark:bg-[#1F2940] dark:hover:bg-[#2B354D]',
        outline:
          'border border-[#E5E8F0] dark:border-[#2B354D] bg-white dark:bg-[#1A2234] text-[#37415D] dark:text-white hover:border-[#D9C6A5]',
        ghost:
          'bg-transparent text-[#434E6E] dark:text-[#D9C6A5] hover:text-[#2B334A] dark:hover:text-white',
      },
      size: {
        default: 'h-11 px-6 py-2.5',
        sm: 'h-9 px-4 py-1.5 text-[11px]',
        lg: 'h-12 px-7 py-3.5',
        icon: 'h-9 w-9 p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export function Button({ className, variant, size, asChild = false, ...props }) {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { buttonVariants };
