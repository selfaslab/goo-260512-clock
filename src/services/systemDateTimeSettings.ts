/** Windows: 설정 → 시간 및 언어 → 날짜 및 시간 */
const WIN_DATE_TIME = 'ms-settings:dateandtime'

/** macOS: 날짜 및 시간 설정 */
const MAC_DATE_TIME = 'x-apple.systempreferences:com.apple.preference.datetime'

/**
 * OS 설정 앱의 날짜·시간 화면을 엽니다. 브라우저 보안 정책상 사용자 클릭 직후에만 동작하는 경우가 많습니다.
 */
export function openSystemDateTimeSettings(): void {
  const ua = navigator.userAgent

  if (/Windows/i.test(ua)) {
    window.location.assign(WIN_DATE_TIME)
    return
  }

  if (/Macintosh|Mac OS X/i.test(ua)) {
    window.location.assign(MAC_DATE_TIME)
    return
  }

  window.open(
    'https://www.google.com/search?q=Linux+%EB%82%A0%EC%A7%9C+%EC%8B%9C%EA%B0%84+%EC%84%A4%EC%A0%95',
    '_blank',
    'noopener,noreferrer',
  )
}
