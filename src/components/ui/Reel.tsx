import { useEffect, useRef } from 'react'
import { Dialog, DialogContent } from './Dialog'
import type { ReelItem } from '../../types'

/** 9:16 poster button. Opens the dialog. Nothing loads except the poster image. */
export function ReelCard({ reel, onOpen }: { reel: ReelItem; onOpen: (reel: ReelItem) => void }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(reel)}
      className="group relative block w-full overflow-hidden rounded-[1rem] bg-beige focus-visible:outline-offset-4"
      aria-label={`Play ${reel.title}`}
    >
      <img
        src={reel.poster}
        alt=""
        loading="lazy"
        decoding="async"
        className="aspect-[9/16] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
      {reel.pinned && (
        <span className="absolute left-3 top-3 rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold text-espresso">
          Pinned
        </span>
      )}
    </button>
  )
}

function ReelVideo({ reel }: { reel: ReelItem }) {
  const ref = useRef<HTMLVideoElement>(null)
  // Pause on close. The element also unmounts with the dialog.
  useEffect(() => () => ref.current?.pause(), [])
  return (
    <video
      ref={ref}
      src={reel.src}
      poster={reel.poster}
      controls
      preload="none"
      playsInline
      className="mx-auto max-h-[70vh] w-auto rounded-xl bg-espresso aspect-[9/16]"
    >
      <track kind="captions" />
    </video>
  )
}

/** Opens one reel. Video loads and plays only on the viewer's click. */
export function ReelDialog({ reel, onClose }: { reel: ReelItem | null; onClose: () => void }) {
  return (
    <Dialog open={Boolean(reel)} onOpenChange={(open) => !open && onClose()}>
      {reel && (
        <DialogContent title={reel.title}>
          <div className="flex flex-col items-center gap-4 pt-6">
            <ReelVideo reel={reel} />
            <p className="text-sm text-ink-muted">{reel.title}. Press play to watch.</p>
          </div>
        </DialogContent>
      )}
    </Dialog>
  )
}
