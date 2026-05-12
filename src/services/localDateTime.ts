export type LocalYmd = {
  year: number
  month: number
  day: number
}

export type LocalClockParts = {
  hours: number
  minutes: number
  seconds: number
  milliseconds: number
}

export type LocalClockAngles = {
  hourDeg: number
  minuteDeg: number
  secondDeg: number
}

export type CalendarCell =
  | { kind: 'empty' }
  | { kind: 'day'; day: number; isToday: boolean }

/** OS 로컬 타임존 기준 연·월·일 */
export function getLocalYmd(date: Date = new Date()): LocalYmd {
  return {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
  }
}

/** OS 로컬 시각의 시·분·초·밀리초 (12/24시 표시와 무관하게 0–23시) */
export function getLocalClockParts(date: Date = new Date()): LocalClockParts {
  return {
    hours: date.getHours(),
    minutes: date.getMinutes(),
    seconds: date.getSeconds(),
    milliseconds: date.getMilliseconds(),
  }
}

export function getLocalClockAngles(date: Date = new Date()): LocalClockAngles {
  const { hours, minutes, seconds, milliseconds } = getLocalClockParts(date)
  const h12 = hours % 12
  const secondProgress = seconds + milliseconds / 1000
  const minuteProgress = minutes + secondProgress / 60
  const hourProgress = h12 + minuteProgress / 60

  const hourDeg = hourProgress * 30 - 90
  const minuteDeg = minuteProgress * 6 - 90
  const secondDeg = secondProgress * 6 - 90

  return { hourDeg, minuteDeg, secondDeg }
}

/** 시스템 로케일로 월·연도 라벨 (예: en 계열이면 MAY 2026, ko면 2026년 5월 등) */
export function getLocalMonthYearLabel(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat(undefined, {
    month: 'short',
    year: 'numeric',
  }).formatToParts(date)
  const month = parts.find((p) => p.type === 'month')?.value ?? ''
  const year = parts.find((p) => p.type === 'year')?.value ?? ''
  const m = /^[a-z]+$/i.test(month.trim()) ? month.toUpperCase() : month
  return `${m} ${year}`.trim()
}

export function getDaysInGregorianMonth(year: number, month1to12: number): number {
  return new Date(year, month1to12, 0).getDate()
}

function localWeekdayIndexForYmd(year: number, month1to12: number, day: number): number {
  return new Date(year, month1to12 - 1, day).getDay()
}

export function buildLocalMonthGrid(reference: Date = new Date()): {
  label: string
  cells: CalendarCell[]
} {
  const { year, month, day: todayDay } = getLocalYmd(reference)
  const label = getLocalMonthYearLabel(reference)
  const daysInMonth = getDaysInGregorianMonth(year, month)
  const startWeekday = localWeekdayIndexForYmd(year, month, 1)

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
