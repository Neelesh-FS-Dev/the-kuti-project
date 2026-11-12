import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Dialog, DialogContent } from './Dialog'
import Picture from './Picture'
import type { GalleryItem } from '../../types'

interface LightboxProps {
  items: GalleryItem[]
  index: number | null
  onIndex: (index: number | null) => void
}

/** Lightbox with arrow-key, swipe and button navigation. The caption is the alt text. */
export default function Lightbox({ items, index, onIndex }: LightboxProps) {
  const touchX = useRef<number | null>(null)
  const open = index !== null
  const count = items.length

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onIndex(((index ?? 0) + 1) % count)
      if (e.key === 'ArrowLeft') onIndex(((index ?? 0) - 1 + count) % count)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, index, count, onIndex])

  const item = index !== null ? items[index] : null

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onIndex(null)}>
      {item && index !== null && (
        <DialogContent title="Photo">
          <div
            className="flex flex-col items-center gap-4 pt-6"
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX
            }}
            onTouchEnd={(e) => {
              if (touchX.current === null) return
              const dx = e.changedTouches[0].clientX - touchX.current
              touchX.current = null
              if (Math.abs(dx) < 50) return
              onIndex(dx < 0 ? (index + 1) % count : (index - 1 + count) % count)
            }}
          >
            <Picture
              src={item.src}
              alt={item.alt}
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain"
            />
            <div className="flex w-full items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onIndex((index - 1 + count) % count)}
                className="inline-flex h-11 min-w-11 items-center justify-center gap-1 rounded-full border border-coffee/40 px-4 text-sm text-coffee hover:bg-beige"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden /> Previous
              </button>
              <p className="flex-1 text-center text-sm text-ink-muted">
                {item.alt} <span className="text-ink-muted">({index + 1} of {count})</span>
              </p>
              <button
                type="button"
                onClick={() => onIndex((index + 1) % count)}
                className="inline-flex h-11 min-w-11 items-center justify-center gap-1 rounded-full border border-coffee/40 px-4 text-sm text-coffee hover:bg-beige"
              >
                Next <ChevronRight className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </div>
        </DialogContent>
      )}
    </Dialog>
  )
}
