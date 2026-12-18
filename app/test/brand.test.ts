import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { BRAND, branded } from '../src/shared/brand'

describe('Double Doink brand', () => {
  it('names the app EverydayMeetings in place of Yogurt, whole words only', () => {
    expect(branded('Quit Yogurt', BRAND.name)).toBe('Quit EverydayMeetings')
    expect(branded('Yogurt is recording', BRAND.name)).toBe('EverydayMeetings is recording')
    expect(branded('yogurt-mcp FrozenYogurt', BRAND.name)).toBe('yogurt-mcp FrozenYogurt')
  })
  it('keeps its own data folder and updates only from the fork', () => {
    expect(BRAND.folder).toBe('EverydayMeetings')
    expect(BRAND.repo).toBe('AustinF2097/EverydayMeetings')
    expect(BRAND.feed).toBe('https://apps.pancreaserver.com/everydaymeetings')
    expect(BRAND.shareSite).toBe('https://share.pancreaserver.com')
  })
  it('gives AI apps an MCP helper with its own name, signed like yogurt-mcp', () => {
    const read = (f: string) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8')
    expect(BRAND.mcpHelper).toBe('everydaymeetings-mcp')
    expect(read('scripts/native.sh')).toContain('cp -f resources/bin/yogurt-mcp resources/bin/everydaymeetings-mcp')
    expect(read('scripts/sign.cjs')).toContain("'everydaymeetings-mcp': 'entitlements.none.plist'")
    const swift = read('native/yogurt-mcp/main.swift')
    expect(swift).toContain('Application Support/EverydayMeetings')
    expect(swift).toContain('"com.doubledoink.everydaymeetings"')
  })
  it('builds as com.doubledoink.everydaymeetings and updates from Pancreaserver', () => {
    const yml = readFileSync(new URL('../electron-builder.yml', import.meta.url), 'utf8')
    expect(yml).toMatch(/^appId: com\.doubledoink\.everydaymeetings$/m)
    expect(yml).toMatch(/^productName: EverydayMeetings$/m)
    expect(yml).toMatch(/^ {2}provider: generic$/m)
    expect(yml).toContain(`  url: ${BRAND.feed}`)
    expect(yml).not.toMatch(/UsageDescription: Yogurt /)
    expect(yml).toMatch(/^dmg:\n  title: EverydayMeetings$/m)
  })
})
