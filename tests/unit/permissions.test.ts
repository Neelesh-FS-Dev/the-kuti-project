import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { gallery } from '../../src/data/gallery'
import { reels } from '../../src/data/reels'

/*
 * Build gate: any media that shows a person needs a recorded permission
 * reference that also appears in docs/permissions.md. Published lists filter
 * out people-flagged items, so this is also a check on the data itself.
 */
describe('photo and video permissions', () => {
  const doc = readFileSync('docs/permissions.md', 'utf8')
  const all = [...gallery, ...reels]

  it('every person-flagged item has a permission recorded in docs/permissions.md', () => {
    for (const item of all.filter((i) => i.people)) {
      expect(item.permission, `${item.id} shows a person without permission`).toBeTruthy()
      expect(doc, `${item.id} permission ${item.permission} is missing from docs/permissions.md`).toContain(
        item.permission as string,
      )
    }
  })

  it('no person-flagged item is published without permission', () => {
    const unapproved = all.filter((i) => i.people && !i.permission)
    expect(unapproved).toEqual([])
  })
})
