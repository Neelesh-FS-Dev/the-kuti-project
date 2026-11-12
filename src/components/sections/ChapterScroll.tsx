import Button from '../ui/Button'
import Picture from '../ui/Picture'
import { chapters } from '../../data/chapters'

// Each chapter is a full-width band. Stacked at every size, with no pinning.
const TONE = [
  { band: 'bg-paper text-black', button: 'outline' as const },
  { band: 'bg-yellow text-black', button: 'outline' as const },
  { band: 'bg-black text-cream', button: 'light' as const },
]

export default function ChapterScroll() {
  return (
    <section aria-label="The café day, in three chapters">
      {chapters.map((c, i) => {
        const tone = TONE[i % TONE.length]
        return (
          <article key={c.id} className={`grid lg:grid-cols-2 ${tone.band}`}>
            <div className={`aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[480px] ${i % 2 ? 'lg:order-2' : ''}`}>
              <Picture
                src={c.image}
                alt={c.imageAlt}
                sizes="(min-width: 1024px) 50vw, 100vw"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center gap-5 px-5 py-14 sm:px-12 lg:px-16">
              <p className="eyebrow text-current opacity-80">{`0${i + 1} · ${c.title}`}</p>
              <h2 className="poster-label text-[clamp(3rem,7vw,5.5rem)]">{c.title}</h2>
              <p className="max-w-md text-lg">{c.copy}</p>
              <div>
                <Button to={c.link.to} variant={tone.button}>
                  {c.link.label}
                </Button>
              </div>
            </div>
          </article>
        )
      })}
    </section>
  )
}
