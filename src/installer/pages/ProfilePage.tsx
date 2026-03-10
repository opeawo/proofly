import { useState } from 'react'
import { Card, Toggle } from '@/components/ui'
import { StatusBadge } from '@/components/domain'
import { installers, jobs } from '@/data'
import { getInitials } from '@/lib/formatters'

const CURRENT_INSTALLER_ID = 'inst-001'

export default function ProfilePage() {
  const installer = installers.find((i) => i.id === CURRENT_INSTALLER_ID)!
  const [available, setAvailable] = useState(installer.available)

  const activeJobs = jobs.filter(
    (j) =>
      j.assignedInstallers.includes(CURRENT_INSTALLER_ID) &&
      (j.status === 'in-progress' || j.status === 'upcoming')
  )

  const rankLabel =
    installer.rank === 'A'
      ? 'Elite'
      : installer.rank === 'B'
        ? 'Pro'
        : installer.rank === 'C'
          ? 'Standard'
          : 'Apprentice'

  return (
    <div className="p-4 space-y-5">
      {/* Avatar + Name */}
      <div className="flex flex-col items-center space-y-3 pt-2">
        <div className="w-20 h-20 rounded-full bg-primary-500 flex items-center justify-center">
          <span className="text-2xl font-bold text-white">
            {getInitials(installer.name)}
          </span>
        </div>
        <div className="text-center space-y-1.5">
          <h1 className="font-display text-xl font-semibold text-navy">
            {installer.name}
          </h1>
          <span className="inline-block bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-medium">
            Rank {installer.rank} &middot; {rankLabel}
          </span>
        </div>
      </div>

      {/* Skill badges */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 scrollbar-none">
        {installer.specialties.map((skill) => (
          <span
            key={skill}
            className="bg-sky text-primary-500 rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap flex-shrink-0"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        <div className="text-center">
          <p className="text-2xl font-bold text-navy">{installer.completedJobs}</p>
          <p className="text-xs text-text-secondary">Jobs</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-navy">{installer.rating}</p>
          <p className="text-xs text-text-secondary">Rating</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-navy">{installer.daysActive}</p>
          <p className="text-xs text-text-secondary">Days Active</p>
        </div>
      </div>

      {/* Pay rate card */}
      <Card variant="bordered" padding="sm">
        <div className="flex items-center justify-between">
          <span className="text-sm text-text-secondary">Pay Rate</span>
          <span className="text-lg font-bold text-navy">
            ${installer.payRate}/hr
          </span>
        </div>
      </Card>

      {/* Availability toggle */}
      <Card variant="bordered" padding="sm">
        <div className="flex items-center justify-between">
          <span className="text-sm text-text-primary font-medium">
            Available for new jobs
          </span>
          <Toggle checked={available} onChange={setAvailable} />
        </div>
      </Card>

      {/* Active jobs list */}
      {activeJobs.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-xs font-medium text-text-secondary uppercase tracking-wider">
            Active Jobs
          </h3>
          {activeJobs.map((job) => (
            <Card key={job.id} variant="bordered" padding="sm">
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">
                    {job.title}
                  </p>
                  <p className="text-xs text-text-secondary">{job.estimatedDuration}</p>
                </div>
                <StatusBadge status={job.status} />
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
