import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { MARK, MARK_FIT } from '../src/shared/logo'
import { Logo, Wordmark } from '../src/renderer/src/components/Logo'

// EverydayMeetings: the mark is a waveform, the same one as the Live Wave app icon.
const svg = (name: string) => readFileSync(join(import.meta.dirname, '../build', name), 'utf8')
const paths = (text: string) => [...text.matchAll(/ d="([^"]+)"/g)].map(m => m[1])

it('draws the waveform mark everywhere it shows, nine bars inside its square', () => {
  expect(MARK.match(/M/g)).toHaveLength(9)
  for (const [x, y] of [...MARK.matchAll(/M([\d.]+) ([\d.]+)/g)].map(m => [Number(m[1]), Number(m[2])])) {
    expect(x).toBeGreaterThanOrEqual(0); expect(x).toBeLessThanOrEqual(100)
    expect(y).toBeGreaterThanOrEqual(0); expect(y).toBeLessThanOrEqual(100)
  }
  expect(paths(svg('logo.svg'))).toEqual([MARK])
  const lockup = renderToStaticMarkup(createElement(Wordmark, { height: 22 }))
  expect(paths(lockup)).toEqual([MARK])
  expect(lockup).toMatch(/>(EverydayMeetings|Yogurt)<\/text>/) // upstream tests run with upstream's name (brand.ts)
})

it('keeps the small mark in its square, in the current colour', () => {
  const corner = renderToStaticMarkup(createElement(Logo, { size: 18, className: 'corner-brand' }))
  expect(paths(corner)).toEqual([MARK])
  expect(corner).toContain('width="18" height="18"')
  expect(corner).toContain('fill="currentColor"')
  expect(corner).toContain(MARK_FIT)
})

it('ships the Live Wave tile in brand teal and charcoal', () => {
  const icon = svg('icon.svg')
  expect(icon).toContain('#4DD4D4')
  expect(icon).toContain('#1A9A9A')
  expect(icon.match(/<rect /g)).toHaveLength(9)
})
