import { useState, useEffect, useCallback } from 'react'

interface ClockState {
  isClockedIn: boolean
  clockInTime: Date | null
  elapsed: number // seconds
  formattedTime: string
}

export function useClockTimer() {
  const [isClockedIn, setIsClockedIn] = useState(false)
  const [clockInTime, setClockInTime] = useState<Date | null>(null)
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    if (!isClockedIn || !clockInTime) return

    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - clockInTime.getTime()) / 1000))
    }, 1000)

    return () => clearInterval(interval)
  }, [isClockedIn, clockInTime])

  const clockIn = useCallback(() => {
    const now = new Date()
    setClockInTime(now)
    setIsClockedIn(true)
    setElapsed(0)
  }, [])

  const clockOut = useCallback(() => {
    setIsClockedIn(false)
    return elapsed
  }, [elapsed])

  const hours = Math.floor(elapsed / 3600)
  const minutes = Math.floor((elapsed % 3600) / 60)
  const seconds = elapsed % 60

  const formattedTime = `${hours.toString().padStart(2, '0')}:${minutes
    .toString()
    .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`

  const formattedDuration = hours > 0
    ? `${hours}h ${minutes}m`
    : `${minutes}m ${seconds}s`

  return {
    isClockedIn,
    clockInTime,
    elapsed,
    formattedTime,
    formattedDuration,
    clockIn,
    clockOut,
  }
}
