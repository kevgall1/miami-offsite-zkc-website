/** April 23, 2026, 6:00 PM in Miami (America/New_York, EDT in late April). */
export const TARGET_MS = new Date('2026-04-23T18:00:00-04:00').getTime()

export type Remaining = {
  days: number
  hours: number
  minutes: number
  seconds: number
  isPast: boolean
}

export function getRemaining(nowMs: number = Date.now()): Remaining {
  const diff = TARGET_MS - nowMs
  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isPast: true,
    }
  }
  const totalSeconds = Math.floor(diff / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  return { days, hours, minutes, seconds, isPast: false }
}
