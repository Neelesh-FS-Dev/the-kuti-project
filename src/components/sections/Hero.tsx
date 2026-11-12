import { Clock, MapPin } from 'lucide-react'
import { banner } from '../../data/banner'
import { site } from '../../data/site'
import { bannerStatus, istClock } from '../../lib/time'
import { useNow } from '../../lib/useNow'
import Button from '../ui/Button'

/**
 * Home banner: a full-width photo band with the headline in the bottom third.
 * Reads and works fully with motion off. The status is computed in the browser,
 * so the prerendered HTML carries only the static hours.
 */
export default function Hero() {
  const now = useNow()
  const status = now ? bannerStatus(istClock(now).minutes, site.hours) : null
  const { image } = banner

  return (
    <section
      aria-label="Welcome to kuti"
      className="relative isolate flex h-screen flex-col justify-center overflow-hidden bg-black text-cream"
    >
      <picture className="absolute inset-0 -z-10 block h-full w-full">
        <source type="image/avif" srcSet={`${image.avif780} 780w, ${image.avifWide} 1440w`} sizes="100vw" />
        <img
          src={image.jpgWide}
          srcSet={`${image.jpg780} 780w, ${image.jpgWide} 1440w`}
          sizes="100vw"
          alt={image.alt}
          fetchPriority="high"
          decoding="async"
          className="banner-photo h-full w-full object-cover"
          style={{ objectPosition: image.objectPosition, backgroundImage: `url(${image.blur})`, backgroundSize: 'cover' }}
        />
      </picture>
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{ background: 'linear-gradient(rgba(17, 17, 17, 0.5), rgba(17, 17, 17, 0.5)), linear-gradient(to top, rgba(17, 17, 17, 0.75) 0%, rgba(17, 17, 17, 0) 60%)' }}
      />

      <div className="container-page relative pt-24 pb-8 sm:pb-12 banner-pt">
        <div className="mx-auto max-w-4xl text-center">
          <a
            href="#week-heading"
            className="banner-label poster-label inline-block border-l-4 border-pink bg-yellow px-3 py-1.5 text-sm text-black hover:bg-yellow/90 banner-focus"
          >
            {banner.label}
          </a>

          <h1 className="banner-rise mt-4 font-display banner-h1 text-[clamp(2.5rem,min(7vw,10vh),6.5rem)] leading-[1.02] font-bold normal-case tracking-tight text-cream [font-stretch:125%]">
            {banner.headline}
          </h1>
          <p className="banner-rise mt-3 font-sans text-lg text-cream sm:text-xl" style={{ animationDelay: '0.3s' }}>
            {banner.subline}
          </p>
          <p className="mt-3 text-sm text-cream/90">{banner.weeklyLine}</p>

          <div className="mt-7 flex flex-col items-center gap-4 banner-stack">
            <p className="banner-fade order-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-cream/80 lg:order-1" style={{ animationDelay: '0.4s' }}>
              <span className="poster-label flex items-center gap-2 text-base text-cream">
                <Clock className="h-4 w-4 text-yellow" strokeWidth={1.5} aria-hidden />
                {status ? status.label : `Daily ${site.hours.open} to ${site.hours.close}`}
              </span>
            </p>
            <div className="banner-fade order-1 flex flex-col items-center gap-3 min-[480px]:flex-row lg:order-2" style={{ animationDelay: '0.4s' }}>
              <Button to={banner.primary.to} variant="yellow" size="lg" className="banner-focus">
                {banner.primary.label}
              </Button>
              <Button to={banner.secondary.to} variant="light" size="lg" className="banner-focus">
                {banner.secondary.label}
              </Button>
            </div>
          </div>

          <p className="banner-fade mt-6 flex items-center justify-center gap-2 text-sm text-cream/80 banner-address" style={{ animationDelay: '0.4s' }}>
            <MapPin className="h-4 w-4 text-yellow" strokeWidth={1.5} aria-hidden />
            {banner.address}
          </p>
        </div>
      </div>
    </section>
  )
}
