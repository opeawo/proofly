import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, Camera, CheckCircle2, WifiOff } from 'lucide-react'
import { Card } from '@/components/ui'
import { jobs, orders, photos } from '@/data'
import { formatTime } from '@/lib/formatters'

// Current installer is Marcus Rivera (inst-001)
const CURRENT_INSTALLER_ID = 'inst-001'

export default function ActiveJobPage() {
  const navigate = useNavigate()
  const [showOffline] = useState(false)

  const activeJobs = jobs.filter(
    (j) => j.assignedInstallers.includes(CURRENT_INSTALLER_ID) && j.status === 'in-progress'
  )
  const currentJob = activeJobs[0]
  const currentOrder = orders.find((o) => o.id === currentJob?.orderId)

  // Photos uploaded today for this order by this installer
  const todayStr = '2026-03-10'
  const todayPhotos = photos.filter(
    (p) =>
      p.orderId === currentJob?.orderId &&
      p.uploadedBy === CURRENT_INSTALLER_ID &&
      p.uploadedAt.startsWith(todayStr)
  )

  // Group photos by upload batch (within 5 minutes of each other)
  const uploadBatches: { time: string; photos: typeof todayPhotos }[] = []
  const sorted = [...todayPhotos].sort(
    (a, b) => new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime()
  )
  for (const photo of sorted) {
    const lastBatch = uploadBatches[uploadBatches.length - 1]
    if (
      lastBatch &&
      new Date(photo.uploadedAt).getTime() -
        new Date(lastBatch.photos[lastBatch.photos.length - 1].uploadedAt).getTime() <
        5 * 60 * 1000
    ) {
      lastBatch.photos.push(photo)
    } else {
      uploadBatches.push({ time: photo.uploadedAt, photos: [photo] })
    }
  }

  if (!currentJob || !currentOrder) {
    return (
      <div className="p-4 space-y-6">
        <div className="text-center py-12">
          <p className="font-display text-lg text-navy font-semibold">No Active Job</p>
          <p className="text-sm text-text-secondary mt-1">
            Check the job board for available work.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 space-y-4">
      {/* Hero Card */}
      <div className="bg-gradient-to-br from-primary-500 to-navy rounded-2xl p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <h1 className="font-display text-xl text-white font-semibold">
              Rodriguez Kitchen
            </h1>
            <div className="flex items-center gap-1.5 text-sm text-white/70">
              <MapPin size={14} />
              <span>{currentJob.address}</span>
            </div>
          </div>
          <span className="bg-white/20 text-white px-3 py-1 rounded-full text-xs whitespace-nowrap">
            In Progress
          </span>
        </div>
        <p className="text-xs text-white/60 mt-3">
          Started {formatTime(currentJob.startTime!)}
        </p>
      </div>

      {/* Primary Action Button */}
      <button
        onClick={() => navigate('/crew/photos')}
        className="w-full bg-white text-primary-500 rounded-xl p-4 shadow flex items-center gap-4 active:bg-gray-50 transition-colors"
      >
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center">
          <Camera size={24} />
        </div>
        <div className="text-left">
          <span className="text-base font-semibold block">Upload Photos</span>
          <span className="text-xs text-text-secondary">
            Tap to add photos or video to this job
          </span>
        </div>
      </button>

      {/* Today's Upload Log */}
      <Card variant="bordered" padding="none">
        <div className="px-4 py-3 border-b border-border">
          <h2 className="font-medium text-sm text-text-primary">Today's Uploads</h2>
        </div>
        {uploadBatches.length === 0 ? (
          <div className="px-4 py-6 text-center">
            <p className="text-sm text-text-secondary">No photos uploaded today</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {uploadBatches.map((batch, idx) => (
              <div key={idx} className="flex items-center gap-3 px-4 py-3">
                <img
                  src={batch.photos[0].thumbnail}
                  alt=""
                  className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text-primary">
                    {formatTime(batch.time)}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {batch.photos.length} photo{batch.photos.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <CheckCircle2 size={18} className="text-success flex-shrink-0" />
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Switch Job link */}
      {activeJobs.length > 1 && (
        <div className="text-center">
          <button className="text-sm text-primary-500 font-medium">
            Switch Job
          </button>
        </div>
      )}

      {/* Offline banner (hidden by default) */}
      {showOffline && (
        <div className="flex items-center gap-2 bg-warning-light text-warning rounded-xl px-4 py-3">
          <WifiOff size={16} />
          <span className="text-sm font-medium">Offline — 2 photos queued</span>
        </div>
      )}
    </div>
  )
}
