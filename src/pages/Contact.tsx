import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Seo from '../components/Seo'
import PageHero from '../components/ui/PageHero'
import { contactSchema, TOPICS, type ContactValues } from '../lib/contactSchema'

const fieldClass =
  'min-h-11 w-full rounded-xl border border-beige bg-cream px-4 py-3 text-espresso placeholder:text-ink-muted focus:border-mocha focus:outline-none aria-[invalid=true]:border-espresso'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', contact: '', topic: '', message: '' },
    mode: 'onTouched',
  })

  // Mocked submission. No endpoint is connected yet.
  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 600))
    reset()
    setSent(true)
  }

  return (
    <>
      <Seo
        title="Contact"
        description="Send a message to The Kuti Project in Baner, Pune. Ask about coffee, food, events or a private booking."
        path="/contact"
      />
      <PageHero
        eyebrow="Contact"
        title="Say hello"
        subtitle="Questions about coffee, food, events or a private booking? Send a note and we'll reply soon."
      />

      <section className="container-page py-16 lg:py-24">
        <div className="mx-auto max-w-2xl">
          {sent ? (
            <div role="status" className="rounded-[1.5rem] border border-beige bg-sand p-8">
              <p className="font-display text-2xl text-espresso">Thanks, we'll reply soon.</p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-4 min-h-11 text-sm font-medium text-coffee underline-offset-4 hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6" aria-label="Contact form">
              <Field id="name" label="Name" error={errors.name?.message}>
                <input id="name" autoComplete="name" className={fieldClass} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} {...register('name')} />
              </Field>

              <Field id="contact" label="Phone or email" error={errors.contact?.message}>
                <input id="contact" autoComplete="email" className={fieldClass} aria-invalid={Boolean(errors.contact)} aria-describedby={errors.contact ? 'contact-error' : undefined} {...register('contact')} />
              </Field>

              <Field id="topic" label="I'm asking about (optional)" error={undefined}>
                <select id="topic" className={fieldClass} {...register('topic')}>
                  <option value="">Choose one</option>
                  {TOPICS.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id="message" label="Message" error={errors.message?.message}>
                <textarea id="message" rows={5} className={fieldClass} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} {...register('message')} />
              </Field>

              <p className="text-xs leading-relaxed text-ink-muted">
                We use the details you share only to reply to your message. TODO: the owner confirms this privacy wording before launch.
              </p>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-11 w-fit items-center rounded-full bg-espresso px-8 text-sm font-medium text-cream hover:bg-coffee disabled:opacity-60"
              >
                {isSubmitting ? 'Sending…' : 'Send message'}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-espresso">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-espresso">
          {error}
        </p>
      )}
    </div>
  )
}
