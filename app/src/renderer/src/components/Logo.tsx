import { APP_NAME } from '../../../shared/brand'
import tile from '../../../../build/icons/128x128.png'
import { MARK, MARK_FIT } from '../../../shared/logo'

/** The EverydayMeetings mark: a waveform. */
export function Logo({ size = 28, className = 'text-accent' }: { size?: number; className?: string }) {
  return (
    <svg data-testid="logo" role="img" aria-label={APP_NAME} width={size} height={size} viewBox="0 0 100 100" className={`shrink-0 ${className}`}>
      <path fill="currentColor" fillRule="evenodd" transform={MARK_FIT} d={MARK} />
    </svg>
  )
}

/** The mark with the name next to it. Sized by its height. */
export function Wordmark({ height = 32 }: { height?: number }) {
  return (
    <svg data-testid="wordmark" role="img" aria-label={APP_NAME} height={height} width={height * 5.6} viewBox="0 0 560 100" className="shrink-0">
      <path fill="var(--accent)" d={MARK} />
      <text x="112" y="72" fontFamily="'Barlow Condensed', 'Avenir Next Condensed', 'SF Pro Display', system-ui, sans-serif" fontWeight="800" fontSize="70" letterSpacing="0.5" className="fill-[#3A3A3A] dark:fill-[#F2F2F3]">{APP_NAME}</text>
    </svg>
  )
}

/** The app tile used by the call prompt and its onboarding illustration. */
export function AppIcon({ className }: { className: string }) {
  return <picture className={className}>
    <source media="(prefers-color-scheme: dark)" srcSet="./prompt-icon-dark.png" />
    <img src={tile} alt="" className="size-full" />
  </picture>
}
