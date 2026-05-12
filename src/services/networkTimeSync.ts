/** 공개 HTTP API만 사용하며 API 키가 필요하지 않습니다. */

const WORLD_TIME_SEOUL = 'https://worldtimeapi.org/api/timezone/Asia/Seoul'

const TIME_API_SEOUL =
  'https://timeapi.io/api/Time/current/zone?timeZone=Asia%2FSeoul'

type WorldTimeApiBody = {
  unixtime?: number
  utc_datetime?: string
}

type TimeApiIoBody = {
  dateTime?: string
}

function clientMidpointMs(before: number, after: number): number {
  return (before + after) / 2
}

/**
 * 네트워크에서 받은 표준 시각과 로컬 `Date.now()`의 차이(ms).
 * 성공 시 이 값을 `Date.now()`에 더하면 인터넷 기준(서버) 시각에 가깝게 맞출 수 있습니다.
 */
export async function fetchNetworkTimeOffsetMs(signal?: AbortSignal): Promise<number> {
  try {
    return await fetchOffsetFromWorldTimeApi(signal)
  } catch {
    return await fetchOffsetFromTimeApiIo(signal)
  }
}

async function fetchOffsetFromWorldTimeApi(signal?: AbortSignal): Promise<number> {
  const wallBefore = Date.now()
  const res = await fetch(WORLD_TIME_SEOUL, { cache: 'no-store', signal })
  const wallAfter = Date.now()
  if (!res.ok) {
    throw new Error(`worldtimeapi HTTP ${res.status}`)
  }
  const body = (await res.json()) as WorldTimeApiBody
  const serverMs =
    body.utc_datetime != null && body.utc_datetime.length > 0
      ? Date.parse(body.utc_datetime)
      : (body.unixtime ?? 0) * 1000
  if (!Number.isFinite(serverMs) || serverMs <= 0) {
    throw new Error('worldtimeapi: invalid server time')
  }
  return serverMs - clientMidpointMs(wallBefore, wallAfter)
}

async function fetchOffsetFromTimeApiIo(signal?: AbortSignal): Promise<number> {
  const wallBefore = Date.now()
  const res = await fetch(TIME_API_SEOUL, { cache: 'no-store', signal })
  const wallAfter = Date.now()
  if (!res.ok) {
    throw new Error(`timeapi.io HTTP ${res.status}`)
  }
  const body = (await res.json()) as TimeApiIoBody
  const raw = body.dateTime
  if (raw == null || raw.length === 0) {
    throw new Error('timeapi.io: missing dateTime')
  }
  const normalized = raw.includes('T') ? raw : raw.replace(' ', 'T')
  const hasZone = /[zZ]$|[+-]\d{2}:?\d{2}$/.test(normalized)
  const serverMs = Date.parse(hasZone ? normalized : `${normalized}+09:00`)
  if (!Number.isFinite(serverMs)) {
    throw new Error('timeapi.io: invalid dateTime')
  }
  return serverMs - clientMidpointMs(wallBefore, wallAfter)
}
