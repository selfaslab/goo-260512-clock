const SEOUL_TZ = 'Asia/Seoul'

const WEEKDAY_SHORT_TO_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
}

export type SeoulYmd = {
  year: number
  month: number
  day: number
}

export type SeoulClockParts = {
  hours: number
  minutes: number
  seconds: number
  milliseconds: number
}

export type SeoulClockAngles = {
  hourDeg: number
  minuteDeg: number
  secondDeg: number
}

export type CalendarCell =
  | { kind: 'empty' }
  | { kind: 'day'; day: number; isToday: boolean }

function pad2(n: number): string {
  return String(n).padStart(2, '0')
}

/** Calendar date components in Asia/Seoul for the given instant. */
export function getSeoulYmd(date: Date = new Date()): SeoulYmd {
  const formatted = new Intl.DateTimeFormat('en-CA', {
    timeZone: SEOUL_TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date)
  const [yearStr, monthStr, dayStr] = formatted.split('-')
  const year = Number(yearStr)
  const month = Number(monthStr)
  const day = Number(dayStr)
  return { year, month, day }
}

const MS_PER_DAY = 86_400_000
const KST_OFFSET_MS = 9 * 3_600_000

/**
 * 한국 표준시(KST, UTC+9, 서머타임 없음) 시·분·초·밀리초.
 * Intl `formatToParts` 대신 UTC 시각에 고정 오프셋을 더해 표시 오차·로케일 이슈를 줄입니다.
 */
export function getSeoulClockParts(date: Date = new Date()): SeoulClockParts {
  const msIntoUtcDay =
    date.getUTCHours() * 3_600_000 +
    date.getUTCMinutes() * 60_000 +
    date.getUTCSeconds() * 1_000 +
    date.getUTCMilliseconds()

  const kstMsIntoDay = msIntoUtcDay + KST_OFFSET_MS
  const wrapped = ((kstMsIntoDay % MS_PER_DAY) + MS_PER_DAY) % MS_PER_DAY

  const hours = Math.floor(wrapped / 3_600_000)
  const minutes = Math.floor((wrapped % 3_600_000) / 60_000)
  const seconds = Math.floor((wrapped % 60_000) / 1_000)
  const milliseconds = wrapped % 1_000

  return { hours, minutes, seconds, milliseconds }
}

export function getSeoulClockAngles(date: Date = new Date()): SeoulClockAngles {
  const { hours, minutes, seconds, milliseconds } = getSeoulClockParts(date)
  const h12 = hours % 12
  const secondProgress = seconds + milliseconds / 1000
  const minuteProgress = minutes + secondProgress / 60
  const hourProgress = h12 + minuteProgress / 60

  const hourDeg = hourProgress * 30 - 90
  const minuteDeg = minuteProgress * 6 - 90
  const secondDeg = secondProgress * 6 - 90

  return { hourDeg, minuteDeg, secondDeg }
}

/** e.g. "MAY 2026" — month/year in Seoul for the given instant. */
export function getSeoulMonthYearLabel(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: SEOUL_TZ,
    month: 'short',
    year: 'numeric',
  }).formatToParts(date)
  const month = parts.find((p) => p.type === 'month')?.value ?? ''
  const year = parts.find((p) => p.type === 'year')?.value ?? ''
  return `${month.toUpperCase()} ${year}`
}

export function getDaysInGregorianMonth(year: number, month1to12: number): number {
  return new Date(Date.UTC(year, month1to12, 0)).getUTCDate()
}

function seoulWeekdayIndexForYmd(year: number, month: number, day: number): number {
  const isoLocalNoon = `${year}-${pad2(month)}-${pad2(day)}T12:00:00+09:00`
  const instant = new Date(isoLocalNoon)
  const short = new Intl.DateTimeFormat('en-US', {
    timeZone: SEOUL_TZ,
    weekday: 'short',
  }).format(instant)
  const idx = WEEKDAY_SHORT_TO_INDEX[short]
  if (idx === undefined) {
    throw new Error(`Unexpected weekday label: ${short}`)
  }
  return idx
}

export function buildSeoulMonthGrid(reference: Date = new Date()): {
  label: string
  cells: CalendarCell[]
} {
  const { year, month, day: todayDay } = getSeoulYmd(reference)
  const label = getSeoulMonthYearLabel(reference)
  const daysInMonth = getDaysInGregorianMonth(year, month)
  const startWeekday = seoulWeekdayIndexForYmd(year, month, 1)

  const cells: CalendarCell[] = []
  for (let i = 0; i < startWeekday; i += 1) {
    cells.push({ kind: 'empty' })
  }
  for (let d = 1; d <= daysInMonth; d += 1) {
    const isToday = d === todayDay
    cells.push({ kind: 'day', day: d, isToday })
  }
  while (cells.length % 7 !== 0) {
    cells.push({ kind: 'empty' })
  }

  return { label, cells }
}
