import { Coffee } from 'lucide-react'
import Seo from '../components/Seo'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found"
        description="The page you're looking for has wandered off. Head back to The Kuti Project home."
        path="/"
      />
      <section className="flex min-h-screen items-center justify-center bg-sand px-6">
        <div className="flex max-w-md flex-col items-center gap-6 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-espresso text-cream">
            <Coffee className="h-7 w-7" strokeWidth={1.6} />
          </span>
          <p className="font-display text-7xl font-semibold text-espresso">404</p>
          <h1 className="font-display text-2xl font-medium text-espresso">
            This page has gone for a coffee break
          </h1>
          <p className="text-coffee/75">
            The page you're looking for isn't on the menu. Let's get you back to
            something warm.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button to="/" variant="primary">
              Back Home
            </Button>
            <Button to="/menu" variant="outline">
              Browse the Menu
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
