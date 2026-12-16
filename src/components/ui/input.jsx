import * as React from 'react';
import { cn } from '@/lib/utils';

export function Input({ className, type = 'text', ...props }) {
  return (
    <input
      type={type}
      className={cn(
        'flex h-11 w-full bg-white dark:bg-[#0F1420] border border-transparent dark:border-[#2B354D] px-4 py-2 text-[13px] text-[#2B334A] dark:text-white placeholder:text-[#6C7489] dark:placeholder:text-[#8E99B2] focus:outline-none focus:ring-2 focus:ring-[#434E6E]/30 dark:focus:ring-[#D9C6A5]/40 disabled:cursor-not-allowed disabled:opacity-50 transition-shadow',
        className
      )}
      {...props}
    />
  );
}
