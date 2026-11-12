import { useSearchParams } from 'react-router-dom'
import * as Tabs from '@radix-ui/react-tabs'
import Seo from '../components/Seo'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/motion/Reveal'
import { menu } from '../data/menu'
import { site } from '../data/site'
import { formatPrice } from '../lib/format'
import type { MenuTab, MenuTabId } from '../types'

const DEFAULT_TAB = 'coffee'

// Each tab opens with its own banner colour, so the menu reads as a set of posters.
const BANNER: Record<MenuTabId, 'yellow' | 'pink' | 'teal'> = {
  coffee: 'yellow',
  drinks: 'pink',
  food: 'teal',
  brunch: 'yellow',
}

export default function Menu() {
  const [params, setParams] = useSearchParams()
  const requested = params.get('tab')
  const value = menu.some((t) => t.id === requested) ? requested! : DEFAULT_TAB

  return (
    <>
      <Seo
        title="Menu"
        description="The Kuti Project menu: coffee, drinks, food and brunch. Fully vegetarian. Prices to be confirmed. Baner, Pune."
        path="/menu"
      />
      <PageHero
        eyebrow="Menu"
        title="Coffee, drinks, food."
        subtitle="Fully vegetarian. Prices are indicative and the final menu follows."
        tone={BANNER[value as MenuTabId]}
      />

      <section className="container-page py-12 sm:py-16">
        <Tabs.Root
          value={value}
          onValueChange={(v) => setParams({ tab: v }, { replace: true })}
          className="flex flex-col"
        >
          <Tabs.List
            aria-label="Menu sections"
            className="sticky top-16 z-20 -mx-5 flex gap-2 overflow-x-auto bg-cream/95 px-5 py-4 backdrop-blur-sm [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
          >
            {menu.map((tab) => (
              <Tabs.Trigger
                key={tab.id}
                value={tab.id}
                className="poster-label min-h-11 shrink-0 rounded-full border border-black px-5 text-base text-black transition-colors hover:bg-paper data-[state=active]:bg-black data-[state=active]:text-cream"
              >
                {tab.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          {menu.map((tab) => (
            <Tabs.Content key={tab.id} value={tab.id} className="pt-10 outline-none">
              <MenuPanel tab={tab} />
            </Tabs.Content>
          ))}
        </Tabs.Root>

        <div className="mt-16 flex flex-col items-start gap-4 border-t border-black/15 pt-10">
          {site.menuPdf ? (
            <a href={site.menuPdf} className="inline-flex min-h-11 items-center rounded-full bg-black px-6 text-sm font-medium text-cream">
              Download menu (PDF)
            </a>
          ) : (
            <p className="text-sm text-ink-muted">The menu PDF will be added once the café supplies it.</p>
          )}
        </div>
      </section>
    </>
  )
}

function MenuPanel({ tab }: { tab: MenuTab }) {
  return (
    <div className="flex flex-col gap-12">
      <p className="max-w-2xl text-base text-ink-muted">{tab.note}</p>
      {tab.sections.length > 0 && (
        <div className="grid gap-12 lg:grid-cols-2">
          {tab.sections.map((section) => (
            <Reveal key={section.title} selector="[data-reveal]" stagger={0.06}>
              <h2 className="poster-label mb-4 text-3xl text-black">{section.title}</h2>
              <ul className="flex flex-col gap-4">
                {section.items.map((name) => (
                  <li key={name} data-reveal className="flex items-baseline gap-3 text-lg text-black">
                    <span className="font-medium">{name}</span>
                    <span aria-hidden className="mb-1 min-w-8 flex-1 border-b-2 border-dotted border-black/40" />
                    <span className="shrink-0 tabular-nums">{formatPrice(null)}</span>
                    <span className="sr-only">, vegetarian</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      )}
      <p className="text-sm font-medium text-black">Vegetarian · all items · {formatPrice(null)} to be confirmed.</p>
    </div>
  )
}
