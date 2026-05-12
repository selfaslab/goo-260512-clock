import { useEffect, useState } from 'react'
import { fetchNetworkTimeOffsetMs } from '../services/networkTimeSync'

const RESYNC_MS = 5 * 60 * 1000

/**
 * 공개 시간 API와 비교해 `Date.now()` 보정값(offset)을 구합니다.
 * 동기화 실패 시 마지막 성공값을 유지하고, 한 번도 성공하지 못하면 0(로컬 시계만 사용)입니다.
 */
export function useNetworkTimeOffset(): { offsetMs: number } {
  const [offsetMs, setOffsetMs] = useState(0)

  useEffect(() => {
    const ac = new AbortController()

    const sync = () => {
      void (async () => {
        try {
          const next = await fetchNetworkTimeOffsetMs(ac.signal)
          if (!ac.signal.aborted) {
            setOffsetMs(next)
          }
        } catch {
          /* 유지 */
        }
      })()
    }

    sync()
    const id = window.setInterval(sync, RESYNC_MS)
    return () => {
      ac.abort()
      window.clearInterval(id)
    }
  }, [])

  return { offsetMs }
}
