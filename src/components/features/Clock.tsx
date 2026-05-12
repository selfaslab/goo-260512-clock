import { useLocalClockAnimation } from '../../hooks/useLocalClockAnimation'

const TICK_COUNT = 12
const CX = 100
const CY = 100

function tipFromAngleDeg(angleDeg: number, length: number): { x2: number; y2: number } {
  const rad = (angleDeg * Math.PI) / 180
  return {
    x2: length * Math.cos(rad),
    y2: length * Math.sin(rad),
  }
}

export function Clock() {
  const { hourDeg, minuteDeg, secondDeg } = useLocalClockAnimation()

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

  const hourTip = tipFromAngleDeg(hourDeg, 48)
  const minuteTip = tipFromAngleDeg(minuteDeg, 68)
  const secondTip = tipFromAngleDeg(secondDeg, 76)

  return (
    <div className="flex items-center justify-center" aria-label="컴퓨터 로컬 시각 기준 아날로그 시계">
      <svg width={200} height={200} viewBox="0 0 200 200" className="drop-shadow-sm">
        <defs>
          <filter id="handShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="rgba(0,0,0,0.35)" />
          </filter>
        </defs>
        <circle cx={CX} cy={CY} r={92} fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" strokeWidth={1} />
        {ticks}
        <g transform={`translate(${CX} ${CY})`} filter="url(#handShadow)">
          <line
            x1={0}
            y1={0}
            x2={hourTip.x2}
            y2={hourTip.y2}
            stroke="rgba(255,255,255,0.92)"
            strokeWidth={5}
            strokeLinecap="round"
          />
          <line
            x1={0}
            y1={0}
            x2={minuteTip.x2}
            y2={minuteTip.y2}
            stroke="rgba(255,255,255,0.95)"
            strokeWidth={3.5}
            strokeLinecap="round"
          />
          <line
            x1={0}
            y1={0}
            x2={secondTip.x2}
            y2={secondTip.y2}
            stroke="#fb923c"
            strokeWidth={1.5}
            strokeLinecap="round"
          />
          <circle cx={secondTip.x2} cy={secondTip.y2} r={3} fill="#fb923c" />
        </g>
        <circle cx={CX} cy={CY} r={3.5} fill="rgba(255,255,255,0.9)" stroke="rgba(0,0,0,0.15)" strokeWidth={0.5} />
      </svg>
    </div>
  )
}
