/**
 * Double Doink build of Yogurt. Everything that names the app, where it updates from and where share links go lives
 * here, so upstream changes merge without touching these choices.
 */
/**
 * Upstream's own tests check upstream's names, so they run with them (vitest sets VITEST); test/brand.test.ts checks
 * this build's. That keeps upstream merges free of test conflicts.
 */
const upstream = typeof process !== 'undefined' && !!process.env?.VITEST && !process.env.EM_BRAND_TEST
export const BRAND = { name: 'EverydayMeetings', folder: 'EverydayMeetings', repo: 'AustinF2097/yogurt',
  /** builds Ship It publishes to Pancreaserver (pancreaserver-notify/everydaymeetings/publish.sh) */
  feed: 'https://notify.pancreaserver.com/mac/everydaymeetings' } as const
const UPSTREAM = { name: 'Yogurt', folder: 'Yogurt', repo: 'FrigadeHQ/yogurt', feed: null } as const
const active = upstream ? UPSTREAM : BRAND
export const APP_NAME: string = active.name
/** the folder in Application Support (%APPDATA%, ~/.config) that holds meetings, recordings and models */
export const DATA_FOLDER: string = active.folder
/** GitHub releases this build updates from: never upstream, whose builds would replace this one */
export const UPDATE_REPO: string = active.repo
/** where installed copies look for new versions (latest-mac.yml); null: GitHub Releases of UPDATE_REPO */
export const UPDATE_FEED: string | null = active.feed
/**
 * The share server (share/, a Docker image) and the site that serves its viewer page at /s/<id>.
 * Point both at your own server once it is up; until then links keep using yogurt.so's.
 */
export const SHARE_SITE = 'https://yogurt.so'
export const SHARE_API = 'https://share-api.yogurt.so'

/** shows the app's own name wherever upstream text says Yogurt */
export const branded = (text: string, name: string = APP_NAME): string => name === 'Yogurt' ? text : text.replace(/\bYogurt\b/g, name)
