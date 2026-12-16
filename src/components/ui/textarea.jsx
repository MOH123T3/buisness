import * as React from 'react';
import { cn } from '@/lib/utils';

export function Textarea({ className, ...props }) {
  return (
    <textarea
      className={cn(
        'flex min-h-[120px] w-full bg-white dark:bg-[#0F1420] border border-transparent dark:border-[#2B354D] p-4 text-[13px] text-[#2B334A] dark:text-white placeholder:text-[#6C7489] dark:placeholder:text-[#8E99B2] focus:outline-none focus:ring-2 focus:ring-[#434E6E]/30 dark:focus:ring-[#D9C6A5]/40 disabled:cursor-not-allowed disabled:opacity-50 transition-shadow resize-y',
        className
      )}
      {...props}
    />
  );
}
