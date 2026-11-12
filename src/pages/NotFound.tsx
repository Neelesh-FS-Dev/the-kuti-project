import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="This page didn't make the calendar." path="/404" />
      <section className="container-page flex min-h-[70vh] flex-col items-center justify-center gap-6 pt-28 text-center">
        <p className="eyebrow">404</p>
        <h1 className="font-display text-4xl font-medium text-espresso sm:text-5xl">This page didn't make the calendar.</h1>
        <p className="max-w-md text-ink-muted">Try one of these instead.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button to="/" variant="primary">
            Home
          </Button>
          <Button to="/menu" variant="outline">
            Menu
          </Button>
          <Button to="/events" variant="outline">
            Events
          </Button>
        </div>
        <Link to="/contact" className="text-sm text-coffee underline-offset-4 hover:underline">
          Or send us a message
        </Link>
      </section>
    </>
  )
}
