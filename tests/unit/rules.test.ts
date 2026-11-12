import { describe, expect, it } from 'vitest'
import { formatPrice } from '../../src/lib/format'
import { contactSchema } from '../../src/lib/contactSchema'

describe('prices', () => {
  it('shows TBC until a price is confirmed', () => {
    expect(formatPrice(null)).toBe('₹ TBC')
  })
  it('formats confirmed prices in rupees', () => {
    expect(formatPrice(1200)).toBe('₹ 1,200')
  })
})

describe('contact form validation', () => {
  const valid = { name: 'Asha', contact: '+91 98765 43210', topic: '', message: 'Do you take bookings for Fridays?' }

  it('accepts a complete message', () => {
    expect(contactSchema.safeParse(valid).success).toBe(true)
  })
  it('accepts an email in place of a phone number', () => {
    expect(contactSchema.safeParse({ ...valid, contact: 'asha@example.com' }).success).toBe(true)
  })
  it('rejects a contact that is neither a phone nor an email', () => {
    const r = contactSchema.safeParse({ ...valid, contact: 'not a contact' })
    expect(r.success).toBe(false)
  })
  it('rejects a short message', () => {
    expect(contactSchema.safeParse({ ...valid, message: 'hi' }).success).toBe(false)
  })
  it('requires a name', () => {
    expect(contactSchema.safeParse({ ...valid, name: ' ' }).success).toBe(false)
  })
  it('allows the topic to be left blank', () => {
    expect(contactSchema.safeParse({ ...valid, topic: '' }).success).toBe(true)
  })
})
