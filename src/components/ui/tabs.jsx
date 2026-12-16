'use client';

import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '@/lib/utils';

export const Tabs = TabsPrimitive.Root;

export function TabsList({ className, ...props }) {
  return (
    <TabsPrimitive.List
      className={cn('inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3', className)}
      {...props}
    />
  );
}

export function TabsTrigger({ className, ...props }) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        'px-4 py-1.5 text-[11px] sm:text-[12px] font-bold tracking-[0.08em] uppercase transition-all duration-200 cursor-pointer text-[#6C7489] dark:text-[#98A4BE] hover:text-[#2B334A] dark:hover:text-white data-[state=active]:bg-[#D9C6A5] data-[state=active]:text-[#2B334A] data-[state=active]:shadow-sm outline-none',
        className
      )}
      {...props}
    />
  );
}

export function TabsContent({ className, ...props }) {
  return <TabsPrimitive.Content className={cn('outline-none', className)} {...props} />;
}
