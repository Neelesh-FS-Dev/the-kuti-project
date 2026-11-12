import { Link } from 'react-router-dom'
import { Coffee, MapPin, Phone, Clock } from 'lucide-react'
import { navLinks, site } from '../../data/site'
import InstagramIcon from '../ui/InstagramIcon'

export default function Footer() {
  return (
    <footer className="bg-teal text-cream">
      <div className="container-page grid grid-cols-2 gap-x-6 gap-y-10 py-16 sm:gap-x-8 md:gap-12 lg:grid-cols-4">
        <div className="col-span-2 flex flex-col gap-4 lg:col-span-1">
          <Link to="/" className="flex items-center gap-2.5 font-display text-xl font-semibold">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cream text-espresso">
              <Coffee className="h-4 w-4" strokeWidth={1.8} />
            </span>
            The Kuti Project
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-cream/85">{site.tagline}</p>
          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-cream/35 px-4 text-sm text-cream hover:border-cream hover:bg-cream hover:text-espresso"
          >
            <InstagramIcon className="h-4 w-4" />
            {site.instagram}
          </a>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-cream/75">Explore</h2>
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="inline-flex min-h-11 items-center text-sm text-cream/85 hover:text-cream">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/contact" className="inline-flex min-h-11 items-center text-sm text-cream/85 hover:text-cream">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-cream/75">Visit</h2>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 text-sm text-cream/85 hover:text-cream"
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
          <a href={site.phoneHref} className="flex min-h-11 items-center gap-3 text-sm text-cream/85 hover:text-cream">
            <Phone className="h-4 w-4 shrink-0 text-clay" />
            {site.phone}
          </a>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-cream/75">Hours</h2>
          <div className="flex items-start gap-3 text-sm text-cream/85">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
            <span>
              Every day, {site.hours.open} to {site.hours.close}
              <br />
              <span className="text-cream/75">Confirm per day</span>
            </span>
          </div>
          <p className="text-sm text-cream/75">About ₹1,100–1,500 for two · Pure vegetarian</p>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/75 sm:flex-row">
          <p>© {new Date().getFullYear()} The Kuti Project · Baner, Pune</p>
          {site.showDemoBanner && (
            <p>Sample website. Details marked [PLACEHOLDER] await client confirmation.</p>
          )}
        </div>
      </div>
    </footer>
  )
}
