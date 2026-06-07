import { Link } from 'react-router-dom'
import { Coffee, MapPin, Phone, Clock } from 'lucide-react'
import { navLinks, site } from '../../data/site'
import InstagramIcon from '../ui/InstagramIcon'

export default function Footer() {
  return (
    <footer className="bg-espresso text-cream">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-10 py-16 sm:gap-x-8 md:grid-cols-2 md:gap-12 lg:grid-cols-4">
        {/* Brand */}
        <div className="col-span-2 flex flex-col gap-4 md:col-span-2 lg:col-span-1">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-display text-xl font-semibold"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-espresso">
              <Coffee className="h-4 w-4" strokeWidth={1.8} />
            </span>
            The Kuti Project
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-cream/70">
            {site.tagline}
          </p>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-cream/25 px-4 py-2 text-sm text-cream/85 transition-colors hover:border-cream hover:bg-cream hover:text-espresso"
          >
            <InstagramIcon className="h-4 w-4" />
            {site.instagram}
          </a>
        </div>

        {/* Navigate */}
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-cream/55">
            Explore
          </h3>
          <ul className="flex flex-col gap-2.5">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-cream/75 transition-colors hover:text-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Visit */}
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-cream/55">
            Visit
          </h3>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 text-sm text-cream/75 transition-colors hover:text-cream"
          >
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
            <span>
              {site.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          </a>
          <a
            href={site.phoneHref}
            className="flex items-center gap-3 text-sm text-cream/75 transition-colors hover:text-cream"
          >
            <Phone className="h-4 w-4 shrink-0 text-clay" />
            {site.phone}
          </a>
        </div>

        {/* Hours */}
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-cream/55">
            Hours
          </h3>
          <div className="flex items-start gap-3 text-sm text-cream/75">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
            <span>
              Open every day
              <br />
              {site.hours}
            </span>
          </div>
          <p className="text-sm text-cream/60">{site.costForTwo} · Pure Veg</p>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} The Kuti Project. Crafted with care in
            Baner, Pune.
          </p>
          <p>Specialty Coffee · Thoughtful Food · Pure Vegetarian</p>
        </div>
      </div>
    </footer>
  )
}
