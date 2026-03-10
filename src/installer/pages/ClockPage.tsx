import { useState, useEffect } from 'react'
import { AlertTriangle, AlertCircle, MapPin } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Button } from '@/components/ui'
import { useClockTimer } from '@/hooks/useClockTimer'
import { jobs, installers, photos } from '@/data'

const CURRENT_INSTALLER_ID = 'inst-001'

export default function ClockPage() {
  const { isClockedIn, clockInTime, formattedTime, formattedDuration, clockIn, clockOut } =
    useClockTimer()
  const [showClockOutConfirm, setShowClockOutConfirm] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())

  const installer = installers.find((i) => i.id === CURRENT_INSTALLER_ID)!
  const currentJob = jobs.find(
    (j) => j.id === installer.currentJobId && j.status === 'in-progress'
  )

  // Live clock for the "not clocked in" state
  useEffect(() => {
    if (isClockedIn) return
    const interval = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(interval)
  }, [isClockedIn])

  const formattedCurrentTime = currentTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  })

  // Check if any photos were uploaded today
  const todayStr = '2026-03-10'
  const todayPhotos = photos.filter(
    (p) =>
      p.orderId === currentJob?.orderId &&
      p.uploadedBy === CURRENT_INSTALLER_ID &&
      p.uploadedAt.startsWith(todayStr)
  )
  const hasPhotosToday = todayPhotos.length > 0

  // Active penalty flags for current installer
  const activeFlags = installer.penalties.filter((p) => !p.resolved)

  const handleClockIn = () => {
    clockIn()
  }

  const handleClockOutRequest = () => {
    setShowClockOutConfirm(true)
  }

  const handleConfirmClockOut = () => {
    clockOut()
    setShowClockOutConfirm(false)
  }

  // Clock Out Confirmation state
  if (showClockOutConfirm) {
    return (
      <div className="p-4 space-y-4">
        <div className="text-center space-y-2 pt-6">
          <p className="font-display text-xl text-navy font-semibold">
            You worked {formattedDuration}
          </p>
          <p className="text-sm text-text-secondary">on Rodriguez Kitchen</p>
        </div>

        {!hasPhotosToday && (
          <div className="flex items-start gap-3 bg-warning-light text-warning rounded-xl px-4 py-3">
            <AlertTriangle size={18} className="flex-shrink-0 mt-0.5" />
            <p className="text-sm font-medium">
              No photos uploaded today — this may result in a flag
            </p>
          </div>
        )}

        <div className="space-y-3 pt-4">
          <Button fullWidth size="lg" onClick={handleConfirmClockOut}>
            Confirm Clock Out
          </Button>
          <Button
            variant="outline"
            fullWidth
            size="lg"
            onClick={() => setShowClockOutConfirm(false)}
          >
            Cancel
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 space-y-5">
      {/* Clocked In State */}
      {isClockedIn ? (
        <>
          {/* Green banner */}
          <div className="bg-success-light text-success rounded-xl p-3 text-center">
            <span className="text-sm font-medium">
              Clocked in &middot;{' '}
              {clockInTime
                ? clockInTime.toLocaleTimeString('en-US', {
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true,
                  })
                : ''}
            </span>
          </div>

          {/* Large live timer */}
          <div className="text-center py-4">
            <p className="text-5xl font-mono font-bold text-navy tracking-tight">
              {formattedTime}
            </p>
          </div>

          {/* Job info */}
          {currentJob && (
            <div className="text-center space-y-1">
              <p className="font-display text-lg text-navy font-semibold">
                Rodriguez Kitchen
              </p>
              <div className="flex items-center justify-center gap-1.5 text-sm text-text-secondary">
                <MapPin size={14} />
                <span>{currentJob.address}</span>
              </div>
            </div>
          )}

          {/* Clock Out button */}
          <Button
            fullWidth
            size="lg"
            className="bg-warning text-white hover:bg-amber-600 active:bg-amber-700 h-14 text-lg font-semibold"
            onClick={handleClockOutRequest}
          >
            Clock Out
          </Button>
        </>
      ) : (
        /* Not Clocked In State */
        <>
          {/* Job info */}
          {currentJob && (
            <div className="text-center space-y-1 pt-4">
              <p className="font-display text-lg text-navy font-semibold">
                Rodriguez Kitchen
              </p>
              <div className="flex items-center justify-center gap-1.5 text-sm text-text-secondary">
                <MapPin size={14} />
                <span>{currentJob.address}</span>
              </div>
            </div>
          )}

          {/* Large time display */}
          <div className="text-center py-6">
            <p className="text-4xl font-mono font-bold text-navy tracking-tight">
              {formattedCurrentTime}
            </p>
          </div>

          {/* Clock In button */}
          <Button
            fullWidth
            size="lg"
            className="bg-success text-white hover:bg-emerald-600 active:bg-emerald-700 h-14 text-lg font-semibold"
            onClick={handleClockIn}
          >
            Clock In
          </Button>

          <p className="text-xs text-text-secondary text-center">
            GPS location will be captured
          </p>
        </>
      )}

      {/* Penalty Flag Section */}
      {activeFlags.length > 0 && (
        <div className="space-y-2 pt-2">
          <h3 className="text-xs font-medium text-text-secondary uppercase tracking-wider">
            Flags
          </h3>
          {activeFlags.map((flag) => (
            <div
              key={flag.id}
              className={cn(
                'flex items-start gap-3 rounded-xl px-4 py-3',
                flag.severity === 'warning'
                  ? 'bg-warning-light'
                  : 'bg-error-light'
              )}
            >
              {flag.severity === 'warning' ? (
                <AlertTriangle
                  size={16}
                  className="text-warning flex-shrink-0 mt-0.5"
                />
              ) : (
                <AlertCircle
                  size={16}
                  className="text-error flex-shrink-0 mt-0.5"
                />
              )}
              <p
                className={cn(
                  'text-sm font-medium',
                  flag.severity === 'warning' ? 'text-warning' : 'text-error'
                )}
              >
                {flag.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
