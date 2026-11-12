interface PageHeroProps {
  eyebrow: string
  title: string
  subtitle: string
  /** Banner colour. Yellow by default. */
  tone?: 'yellow' | 'pink' | 'teal'
}

const TONE = {
  yellow: 'bg-yellow text-black',
  pink: 'bg-pink text-black',
  teal: 'bg-teal text-cream',
} as const

/** Poster-style banner at the top of every inner page. Condensed type on a flat colour. */
export default function PageHero({ eyebrow, title, subtitle, tone = 'yellow' }: PageHeroProps) {
  return (
    <section className={`${TONE[tone]} pt-32 pb-14 sm:pt-36 sm:pb-20`}>
      <div className="container-page flex max-w-4xl flex-col gap-4">
        <p className="eyebrow text-current">{eyebrow}</p>
        <h1 className="poster-label text-[clamp(3rem,8vw,6.5rem)]">{title}</h1>
        <p className="max-w-2xl text-lg">{subtitle}</p>
      </div>
    </section>
  )
}
