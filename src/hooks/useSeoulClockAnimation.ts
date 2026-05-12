import { useEffect, useState } from 'react'
import { getSeoulClockAngles, type SeoulClockAngles } from '../services/seoulDateTime'

function syncedNow(offsetMs: number): Date {
  return new Date(Date.now() + offsetMs)
}

export function useSeoulClockAnimation(offsetMs: number): SeoulClockAngles {
  const [angles, setAngles] = useState<SeoulClockAngles>(() =>
    getSeoulClockAngles(syncedNow(offsetMs)),
  )

  useEffect(() => {
    let frame = 0
    const tick = () => {
      setAngles(getSeoulClockAngles(syncedNow(offsetMs)))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [offsetMs])

  return angles
}
