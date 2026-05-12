import { useSeoulClockAnimation } from '../../hooks/useSeoulClockAnimation'

const TICK_COUNT = 12
const CX = 100
const CY = 100

type ClockProps = {
  offsetMs: number
}

export function Clock({ offsetMs }: ClockProps) {
  const { hourDeg, minuteDeg, secondDeg } = useSeoulClockAnimation(offsetMs)

  const ticks = Array.from({ length: TICK_COUNT }, (_, i) => {
    const angleDeg = (i / TICK_COUNT) * 360 - 90
    const rad = (angleDeg * Math.PI) / 180
    const rInner = 78
    const rOuter = 88
    const x1 = CX + rInner * Math.cos(rad)
    const y1 = CY + rInner * Math.sin(rad)
    const x2 = CX + rOuter * Math.cos(rad)
    const y2 = CY + rOuter * Math.sin(rad)
    return (
      <line
        key={i}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="rgba(255,255,255,0.22)"
        strokeWidth={0.6}
        strokeLinecap="round"
      />
    )
  })

  return (
    <div className="flex items-center justify-center" aria-label="서울 기준 아날로그 시계">
      <svg width={200} height={200} viewBox="0 0 200 200" className="drop-shadow-sm">
        <defs>
          <filter id="handShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="rgba(0,0,0,0.35)" />
          </filter>
        </defs>
        <circle cx={CX} cy={CY} r={92} fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" strokeWidth={1} />
        {ticks}
        <g transform={`translate(${CX} ${CY})`} filter="url(#handShadow)">
          <g transform={`rotate(${hourDeg})`}>
            <rect x={-3} y={-8} width={6} height={52} rx={1.5} fill="rgba(255,255,255,0.92)" />
          </g>
          <g transform={`rotate(${minuteDeg})`}>
            <rect x={-2} y={-10} width={4} height={72} rx={1} fill="rgba(255,255,255,0.95)" />
          </g>
          <g transform={`rotate(${secondDeg})`}>
            <rect x={-0.75} y={-12} width={1.5} height={78} rx={0.75} fill="#fb923c" />
            <circle cx={0} cy={64} r={3} fill="#fb923c" />
          </g>
        </g>
        <circle cx={CX} cy={CY} r={3.5} fill="rgba(255,255,255,0.9)" stroke="rgba(0,0,0,0.15)" strokeWidth={0.5} />
      </svg>
    </div>
  )
}
