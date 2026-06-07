import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLenis } from 'lenis/react'
import { Leaf } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/ui/PageHero'
import MenuItemRow from '../components/ui/MenuItemRow'
import Button from '../components/ui/Button'
import { menu } from '../data/menu'
import { site } from '../data/site'
import { staggerContainer, fadeUp, viewportOnce } from '../lib/motion'

export default function Menu() {
  const [active, setActive] = useState(menu[0].id)
  const lenis = useLenis()

  const scrollToCategory = (id: string) => {
    setActive(id)
    const el = document.getElementById(`cat-${id}`)
    if (!el) return
    if (lenis) {
      lenis.scrollTo(el, { offset: -140 })
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY - 140
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <>
      <Seo
        title="Menu"
        description="Explore The Kuti Project menu — matcha, specialty coffee, small bites, sandwiches, pasta mains, wood-style pizzas, salads and desserts. Fully vegetarian, Baner, Pune."
        path="/menu"
      />
      <PageHero
        eyebrow="Our Menu"
        title="Crafted to be savoured, all of it vegetarian"
        subtitle="From ceremonial matcha and specialty coffee to slow-proofed pizzas and house desserts — here's everything we love to make."
      />

      {/* Sticky category nav */}
      <div className="sticky top-16 z-30 border-y border-beige/70 bg-cream/85 backdrop-blur-md">
        <div className="container-page flex gap-2 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {menu.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => scrollToCategory(cat.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                active === cat.id
                  ? 'bg-espresso text-cream'
                  : 'bg-beige/50 text-coffee/80 hover:bg-beige'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <section className="bg-cream py-16 sm:py-20">
        <div className="container-page flex flex-col gap-20">
          {menu.map((cat) => (
            <div key={cat.id} id={`cat-${cat.id}`} className="scroll-mt-40">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className="mb-8 flex flex-col gap-2 border-b border-beige pb-6"
              >
                <span className="eyebrow flex items-center gap-2">
                  <Leaf className="h-3.5 w-3.5 text-matcha" /> Pure Vegetarian
                </span>
                <h2 className="font-display text-3xl font-medium text-espresso sm:text-4xl">
                  {cat.title}
                </h2>
                <p className="max-w-2xl text-base text-coffee/75">{cat.blurb}</p>
              </motion.div>

              {/* Sub-grouped (e.g. Hot / Cold beverages) */}
              {cat.groups ? (
                <div className="grid gap-12 lg:grid-cols-2">
                  {cat.groups.map((group) => (
                    <div key={group.title}>
                      <h3 className="mb-3 font-display text-xl font-medium text-mocha">
                        {group.title}
                      </h3>
                      <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="show"
                        viewport={viewportOnce}
                      >
                        {group.items.map((item) => (
                          <MenuItemRow key={item.name} item={item} />
                        ))}
                      </motion.div>
                    </div>
                  ))}
                </div>
              ) : (
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewportOnce}
                  className="grid gap-x-12 gap-y-0 md:grid-cols-2"
                >
                  {cat.items?.map((item) => (
                    <MenuItemRow key={item.name} item={item} />
                  ))}
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer note */}
      <section className="bg-sand py-16">
        <div className="container-page flex flex-col items-center gap-5 text-center">
          <p className="max-w-2xl text-coffee/80">
            Prices average around {site.costForTwo}. Our menu is fully
            vegetarian and changes gently with the seasons — ask our team for
            today's specials.
          </p>
          <Button href={site.phoneHref} variant="primary">
            Call to Reserve a Table
          </Button>
        </div>
      </section>
    </>
  )
}
