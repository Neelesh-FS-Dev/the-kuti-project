import { z } from 'zod'

const PHONE = /^\+?[0-9][0-9\s-]{7,14}$/
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const TOPICS = [
  { value: 'coffee', label: 'Coffee' },
  { value: 'food', label: 'Food' },
  { value: 'events', label: 'Events' },
  { value: 'private', label: 'Private booking' },
  { value: 'other', label: 'Other' },
] as const

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name.')
    .max(80, 'Please keep your name under 80 characters.'),
  contact: z
    .string()
    .trim()
    .min(1, 'Add a phone number or an email.')
    .refine(
      (v) => PHONE.test(v) || EMAIL.test(v),
      'Enter a valid phone number or email address.',
    ),
  topic: z.union([z.literal(''), z.enum(TOPICS.map((t) => t.value))]),
  message: z
    .string()
    .trim()
    .min(10, 'Your message should be at least 10 characters.')
    .max(1000, 'Your message is too long (1000 characters at most).'),
})

export type ContactValues = z.infer<typeof contactSchema>
