import Seo from '../components/Seo'
import Hero from '../components/sections/Hero'
import FeaturedMenu from '../components/sections/FeaturedMenu'
import AboutPreview from '../components/sections/AboutPreview'
import FeatureGrid from '../components/sections/FeatureGrid'
import Testimonials from '../components/sections/Testimonials'
import CtaSection from '../components/sections/CtaSection'

export default function Home() {
  return (
    <>
      <Seo
        title="Specialty Vegetarian Café in Baner, Pune"
        description="The Kuti Project — crafted coffee, thoughtful vegetarian food and unhurried moments in Baner, Pune. Pet friendly, work friendly, free WiFi and outdoor seating."
        path="/"
      />
      <Hero />
      <FeaturedMenu />
      <AboutPreview />
      <FeatureGrid />
      <Testimonials />
      <CtaSection />
    </>
  )
}
