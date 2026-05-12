import { useEffect, useMemo, useState } from 'react'
import { buildSeoulMonthGrid } from '../../services/seoulDateTime'

const WEEK_HEADERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'] as const

type CalendarProps = {
  offsetMs: number
}

function syncedNow(offsetMs: number): Date {
  return new Date(Date.now() + offsetMs)
}

export function Calendar({ offsetMs }: CalendarProps) {
  const [reference, setReference] = useState(() => syncedNow(offsetMs))

  useEffect(() => {
    const id = window.setInterval(() => setReference(syncedNow(offsetMs)), 30_000)
    return () => window.clearInterval(id)
  }, [offsetMs])

  useEffect(() => {
    setReference(syncedNow(offsetMs))
  }, [offsetMs])

  const { label, cells } = useMemo(() => buildSeoulMonthGrid(reference), [reference])

  return (
    <div className="flex w-full flex-col gap-2 text-white/90">
      <div className="text-center text-[11px] font-medium uppercase tracking-[0.2em] text-white/70">
        {label}
      </div>
      <div className="grid grid-cols-7 gap-y-0.5 text-center">
        {WEEK_HEADERS.map((h, i) => (
          <div
            key={`${h}-${i}`}
            className="text-[9px] font-normal text-white/35"
          >
            {h}
          </div>
        ))}
        {cells.map((cell, idx) => {
          if (cell.kind === 'empty') {
            return <div key={`e-${idx}`} className="h-6" />
          }
          return (
            <div key={`d-${idx}`} className="relative flex h-6 items-center justify-center">
              <span
                className={`text-[11px] font-medium tabular-nums ${
                  cell.isToday ? 'text-white' : 'text-white/55'
                }`}
              >
                {cell.day}
              </span>
              {cell.isToday ? (
                <>
                  <span
                    className="pointer-events-none absolute inset-0 rounded-md bg-orange-400/15 shadow-today-glow ring-1 ring-orange-400/25"
                    aria-hidden
                  />
                  <span
                    className="pointer-events-none absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-orange-400/90 shadow-[0_0_6px_rgba(251,146,60,0.9)]"
                    aria-hidden
                  />
                </>
              ) : null}
            </div>
          )
        })}
      </div>
    </div>
  )
}
