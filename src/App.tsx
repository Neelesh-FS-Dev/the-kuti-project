import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import { MotionProvider } from './components/MotionProvider'
import Home from './pages/Home'

// Inner pages are code-split so the home page stays lean.
const Menu = lazy(() => import('./pages/Menu'))
const Events = lazy(() => import('./pages/Events'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Reels = lazy(() => import('./pages/Reels'))
const About = lazy(() => import('./pages/About'))
const Visit = lazy(() => import('./pages/Visit'))
const Contact = lazy(() => import('./pages/Contact'))
const NotFound = lazy(() => import('./pages/NotFound'))

function PageFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-beige border-t-espresso" />
      <span className="sr-only">Loading…</span>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <MotionProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="menu" element={<Suspense fallback={<PageFallback />}><Menu /></Suspense>} />
            <Route path="events" element={<Suspense fallback={<PageFallback />}><Events /></Suspense>} />
            <Route path="gallery" element={<Suspense fallback={<PageFallback />}><Gallery /></Suspense>} />
            <Route path="reels" element={<Suspense fallback={<PageFallback />}><Reels /></Suspense>} />
            <Route path="about" element={<Suspense fallback={<PageFallback />}><About /></Suspense>} />
            <Route path="visit" element={<Suspense fallback={<PageFallback />}><Visit /></Suspense>} />
            <Route path="contact" element={<Suspense fallback={<PageFallback />}><Contact /></Suspense>} />
            <Route path="*" element={<Suspense fallback={<PageFallback />}><NotFound /></Suspense>} />
          </Route>
        </Routes>
      </MotionProvider>
    </BrowserRouter>
  )
}
