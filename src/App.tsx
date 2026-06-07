import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import SmoothScroll from './components/SmoothScroll'
import Home from './pages/Home'

// Code-split inner pages to keep the initial bundle lean (Lighthouse > 90).
const About = lazy(() => import('./pages/About'))
const Menu = lazy(() => import('./pages/Menu'))
const Reviews = lazy(() => import('./pages/Reviews'))
const Visit = lazy(() => import('./pages/Visit'))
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
      <SmoothScroll>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route
            path="about"
            element={
              <Suspense fallback={<PageFallback />}>
                <About />
              </Suspense>
            }
          />
          <Route
            path="menu"
            element={
              <Suspense fallback={<PageFallback />}>
                <Menu />
              </Suspense>
            }
          />
          <Route
            path="reviews"
            element={
              <Suspense fallback={<PageFallback />}>
                <Reviews />
              </Suspense>
            }
          />
          <Route
            path="visit"
            element={
              <Suspense fallback={<PageFallback />}>
                <Visit />
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={<PageFallback />}>
                <NotFound />
              </Suspense>
            }
          />
        </Route>
      </Routes>
      </SmoothScroll>
    </BrowserRouter>
  )
}
