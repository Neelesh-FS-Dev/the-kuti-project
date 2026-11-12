import Seo from '../components/Seo'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/motion/Reveal'

const values = [
  { title: 'Crafted coffee', line: '[PLACEHOLDER: one line about the coffee.]' },
  { title: 'Thoughtful food', line: '[PLACEHOLDER: one line about the food.]' },
  { title: 'Unhurried moments', line: '[PLACEHOLDER: one line about the room and the pace.]' },
]

export default function About() {
  return (
    <>
      <Seo
        title="About"
        description="The story behind The Kuti Project, a specialty café in Baner, Pune: crafted coffee, thoughtful food and unhurried moments."
        path="/about"
      />
      <PageHero
        eyebrow="About"
        title="The Kuti Project"
        subtitle="[PLACEHOLDER: a one-line introduction to the café, from the owners.]"
      />

      <section className="container-page grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <Reveal className="flex flex-col gap-6 lg:col-span-7">
          <span className="eyebrow">Our story</span>
          <p className="text-lg leading-relaxed text-ink-muted">[PLACEHOLDER: first paragraph of the café's story.]</p>
          <p className="text-lg leading-relaxed text-ink-muted">[PLACEHOLDER: second paragraph of the café's story.]</p>
          <p className="text-lg leading-relaxed text-ink-muted">[PLACEHOLDER: third paragraph of the café's story.]</p>
        </Reveal>
      </section>

      <section aria-labelledby="values-heading" className="bg-sand py-16 sm:py-24">
        <div className="container-page flex flex-col gap-10">
          <h2 id="values-heading" className="font-display text-3xl font-medium text-espresso sm:text-4xl">
            What we care about
          </h2>
          <Reveal selector="[data-reveal]" stagger={0.1} className="grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <article key={v.title} data-reveal className="flex flex-col gap-4 rounded-[1.5rem] border border-beige bg-cream p-7">
                <h3 className="font-display text-2xl font-medium text-espresso">{v.title}</h3>
                <p className="text-sm text-ink-muted">{v.line}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="team-heading" className="container-page py-16 sm:py-24">
        <Reveal className="flex flex-col gap-6">
          <h2 id="team-heading" className="font-display text-3xl font-medium text-espresso sm:text-4xl">
            The team
          </h2>
          <div className="rounded-[1.5rem] border border-dashed border-clay bg-sand p-8 text-sm text-ink-muted">
            [PLACEHOLDER: team names and roles. Photos are added only with written permission from each person.]
          </div>
        </Reveal>
      </section>
    </>
  )
}
