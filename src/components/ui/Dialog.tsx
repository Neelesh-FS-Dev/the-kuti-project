/* eslint-disable react-refresh/only-export-components -- Root and Trigger re-export Radix primitives, not components. */
import type { ReactNode } from 'react'
import * as RadixDialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'

/*
 * shadcn-style Dialog and Sheet on Radix primitives, restyled to the kuti
 * tokens. Open and close is a 250ms fade with a 0.98 scale. Reduced motion
 * removes the scale (see index.css).
 */

export const Dialog = RadixDialog.Root
export const DialogTrigger = RadixDialog.Trigger
export const DialogClose = RadixDialog.Close

interface ContentProps {
  title: string
  children: ReactNode
  className?: string
}

export function DialogContent({ title, children, className = '' }: ContentProps) {
  return (
    <RadixDialog.Portal>
      <RadixDialog.Overlay className="dlg-overlay fixed inset-0 z-[60] bg-espresso/60" />
      <RadixDialog.Content
        className={`dlg-content fixed left-1/2 top-1/2 z-[70] w-[min(94vw,64rem)] max-h-[90vh] -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-[1.25rem] bg-cream p-5 shadow-[var(--shadow-lift)] outline-none sm:p-7 ${className}`}
      >
        <RadixDialog.Title className="sr-only">{title}</RadixDialog.Title>
        {children}
        <RadixDialog.Close
          className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream/90 text-espresso hover:bg-beige"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </RadixDialog.Close>
      </RadixDialog.Content>
    </RadixDialog.Portal>
  )
}

export function SheetContent({ title, children }: { title: string; children: ReactNode }) {
  return (
    <RadixDialog.Portal>
      <RadixDialog.Overlay className="dlg-overlay fixed inset-0 z-[60] bg-espresso/50" />
      <RadixDialog.Content className="dlg-sheet fixed inset-y-0 right-0 z-[70] flex w-[min(88vw,22rem)] flex-col gap-6 bg-cream p-6 shadow-[var(--shadow-lift)] outline-none">
        <div className="flex items-center justify-between">
          <RadixDialog.Title className="font-display text-lg font-semibold text-espresso">
            {title}
          </RadixDialog.Title>
          <RadixDialog.Close
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-espresso hover:bg-beige"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </RadixDialog.Close>
        </div>
        {children}
      </RadixDialog.Content>
    </RadixDialog.Portal>
  )
}
