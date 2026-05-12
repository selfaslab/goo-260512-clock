import { useEffect, useState } from 'react'
import { getLocalClockAngles, type LocalClockAngles } from '../services/localDateTime'

export function useLocalClockAnimation(): LocalClockAngles {
  const [angles, setAngles] = useState<LocalClockAngles>(() => getLocalClockAngles(new Date()))

  useEffect(() => {
    let frame = 0
    const tick = () => {
      setAngles(getLocalClockAngles(new Date()))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  return angles
}
