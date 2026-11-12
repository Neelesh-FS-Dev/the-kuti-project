import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Coffee } from 'lucide-react'
import { navLinks, site } from '../../data/site'
import { istClock, openStatus } from '../../lib/time'
import { useNow } from '../../lib/useNow'
import Button from '../ui/Button'
import { Dialog, DialogTrigger, SheetContent, DialogClose } from '../ui/Dialog'

function OpenStatus() {
  const now = useNow()
  // Empty until mounted, so prerendered HTML never shows a stale state.
  if (!now) {
    return <span className="text-xs text-ink-muted">{`Daily ${site.hours.open}–${site.hours.close}`}</span>
  }
  const status = openStatus(istClock(now).minutes, site.hours)
  return (
    <span
      className={`flex items-center gap-2 text-xs font-medium ${status.isOpen ? 'text-matchadeep' : 'text-ink-muted'}`}
      role="status"
    >
      <span
        aria-hidden
        className={`h-2 w-2 rounded-full ${status.isOpen ? 'bg-matcha' : 'bg-clay'}`}
      />
      {status.label}
    </span>
  )
}

export default function Navbar() {
  const isHome = useLocation().pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  // Home only: hides on scroll down, returns on scroll up. Always shown near the top.
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        const delta = y - lastY
        setScrolled(y > 24)
        if (isHome) {
          if (y < 80) setHidden(false)
          else if (delta > 6) setHidden(true)
          else if (delta < -6) setHidden(false)
        }
        lastY = y
        ticking = false
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  return (
    <header
      onFocus={() => setHidden(false)}
      className={
        isHome
          ? `fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-cream/95 backdrop-blur-sm transition-transform duration-300 motion-reduce:transition-none ${hidden ? '-translate-y-full' : 'translate-y-0'}`
          : `fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'glass shadow-[var(--shadow-soft)]' : 'bg-transparent'}`
      }
    >
      <nav aria-label="Main" className="container-page flex h-18 items-center justify-between gap-6 py-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-espresso"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso text-cream">
            <Coffee className="h-4 w-4" strokeWidth={1.8} />
          </span>
          The Kuti Project
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `relative inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium transition-colors duration-300 ${
                    isActive ? 'text-espresso' : 'text-ink-muted hover:text-espresso'
                  }`
                }
              >
                {({ isActive }) => (
                  <span className="relative">
                    {link.label}
                    {isActive && (
                      <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-clay" />
                    )}
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-5 lg:flex">
          <OpenStatus />
          <Button to="/contact" variant="primary" size="md">
            Contact
          </Button>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-espresso transition-colors hover:bg-beige/60 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </DialogTrigger>
          <SheetContent title="Menu">
            <OpenStatus />
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <DialogClose asChild>
                    <Link
                      to={link.to}
                      className="flex min-h-11 items-center rounded-2xl px-4 text-base font-medium text-ink-muted hover:bg-beige/50"
                    >
                      {link.label}
                    </Link>
                  </DialogClose>
                </li>
              ))}
            </ul>
            <DialogClose asChild>
              <Link
                to="/contact"
                className="mt-auto inline-flex min-h-11 items-center justify-center rounded-full bg-espresso px-6 text-sm font-medium text-cream"
              >
                Contact
              </Link>
            </DialogClose>
          </SheetContent>
        </Dialog>
      </nav>
    </header>
  )
}
