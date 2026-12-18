/**
 * Double Doink build of Yogurt. Everything that names the app, where it updates from and where share links go lives
 * here, so upstream changes merge without touching these choices.
 */
/**
 * Upstream's own tests check upstream's names, so they run with them (vitest sets VITEST); test/brand.test.ts checks
 * this build's. That keeps upstream merges free of test conflicts.
 */
const upstream = typeof process !== 'undefined' && !!process.env?.VITEST && !process.env.EM_BRAND_TEST
export const BRAND = { name: 'EverydayMeetings', folder: 'EverydayMeetings', repo: 'AustinF2097/EverydayMeetings',
  /** the download page on Pancreaserver (pancreaserver-notify/everydaymeetings), for builds that update themselves */
  feed: 'https://apps.pancreaserver.com/everydaymeetings',
  /** share links: Pancreaserver's share server (pancreaserver-notify/server/shares.go), on the tailnet only */
  shareSite: 'https://share.pancreaserver.com', shareApi: 'https://share.pancreaserver.com',
  /** the program AI apps start for MCP on a Mac (a copy of yogurt-mcp, scripts/native.sh) */
  mcpHelper: 'everydaymeetings-mcp' } as const
const UPSTREAM = { name: 'Yogurt', folder: 'Yogurt', repo: 'FrigadeHQ/yogurt', feed: null,
  shareSite: 'https://yogurt.so', shareApi: 'https://share-api.yogurt.so', mcpHelper: 'yogurt-mcp' } as const
const active = upstream ? UPSTREAM : BRAND
export const APP_NAME: string = active.name
/** the folder in Application Support (%APPDATA%, ~/.config) that holds meetings, recordings and models */
export const DATA_FOLDER: string = active.folder
/** GitHub releases this build updates from: never upstream, whose builds would replace this one */
export const UPDATE_REPO: string = active.repo
/** where installed copies look for new versions (latest-mac.yml); null: GitHub Releases of UPDATE_REPO */
export const UPDATE_FEED: string | null = active.feed
/** the MCP helper's file name on a Mac, the one Settings → AI apps shows */
export const MCP_HELPER: string = active.mcpHelper
/** where share links point and where the app uploads them (the API is SHARE_API/v1/shares) */
export const SHARE_SITE: string = active.shareSite
export const SHARE_API: string = active.shareApi
/** links go through our own server, so Yogurt's sharing terms don't apply */
export const OWN_SHARE_SERVER = SHARE_SITE !== UPSTREAM.shareSite

/** shows the app's own name wherever upstream text says Yogurt */
export const branded = (text: string, name: string = APP_NAME): string => name === 'Yogurt' ? text : text.replace(/\bYogurt\b/g, name)
