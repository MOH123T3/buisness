'use client';

import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogPortal = DialogPrimitive.Portal;
export const DialogClose = DialogPrimitive.Close;

export function DialogOverlay({ className, ...props }) {
  return (
    <DialogPrimitive.Overlay
      className={cn(
        'fixed inset-0 z-50 bg-[#1B2234]/80 backdrop-blur-[1px] animate-fade-modal',
        className
      )}
      {...props}
    />
  );
}

export function DialogContent({ className, children, showCloseButton = true, ...props }) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        className={cn(
          'fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-[760px] -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-[#1A2234] shadow-2xl overflow-hidden animate-fade-modal outline-none',
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            aria-label="Close modal"
            className="absolute top-3 right-3 z-10 w-9 h-9 bg-white dark:bg-[#1A2234] text-[#2B334A] dark:text-white flex items-center justify-center shadow hover:bg-[#F8F6F1] dark:hover:bg-[#232C42] transition-colors cursor-pointer"
          >
            <X size={18} />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
}

export function DialogHeader({ className, ...props }) {
  return <div className={cn('flex flex-col space-y-1.5', className)} {...props} />;
}

export function DialogTitle({ className, ...props }) {
  return (
    <DialogPrimitive.Title
      className={cn(
        'font-heading text-[24px] font-bold leading-tight text-[#37415D] dark:text-white',
        className
      )}
      {...props}
    />
  );
}

export function DialogDescription({ className, ...props }) {
  return (
    <DialogPrimitive.Description
      className={cn('text-[14px] leading-[1.75] text-[#555E75] dark:text-[#B4BED4]', className)}
      {...props}
    />
  );
}
