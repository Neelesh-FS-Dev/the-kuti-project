import { useState } from 'react'
import { MapPin } from 'lucide-react'
import { site } from '../../data/site'

/** Map card. The Google Maps embed loads only after the viewer clicks. */
export default function MapEmbed() {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className="relative min-h-80 overflow-hidden rounded-[2rem] border border-beige bg-sand shadow-[var(--shadow-soft)]">
      {loaded ? (
        <iframe
          title="The Kuti Project location on Google Maps"
          src={site.mapsEmbedUrl}
          className="h-full min-h-80 w-full"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="flex h-full min-h-80 flex-col items-center justify-center gap-4 p-8 text-center">
          <MapPin className="h-8 w-8 text-mocha" aria-hidden />
          <p className="max-w-xs text-sm text-ink-muted">
            The map loads from Google when you ask for it.
          </p>
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="inline-flex min-h-11 items-center rounded-full bg-espresso px-6 text-sm font-medium text-cream hover:bg-coffee"
          >
            Show map
          </button>
        </div>
      )}
    </div>
  )
}
