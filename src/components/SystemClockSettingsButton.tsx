import { openSystemDateTimeSettings } from '../services/systemDateTimeSettings'

type SystemClockSettingsButtonProps = {
  className?: string
}

export function SystemClockSettingsButton({ className = '' }: SystemClockSettingsButtonProps) {
  return (
    <button
      type="button"
      onClick={() => openSystemDateTimeSettings()}
      className={`absolute left-2 top-2 z-20 flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white/70 shadow-sm backdrop-blur-md transition hover:border-white/25 hover:bg-white/[0.12] hover:text-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400/80 active:scale-95 ${className}`}
      aria-label="시스템 날짜 및 시간 설정 열기"
      title="날짜 및 시간 설정"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </svg>
    </button>
  )
}
