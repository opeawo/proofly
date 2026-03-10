import { useState, useMemo } from 'react'
import {
  UserPlus,
  Star,
  AlertTriangle,
  Clock,
  Camera,
  ChevronDown,
  ChevronUp,
  Briefcase,
} from 'lucide-react'
import { cn } from '@/lib/cn'
import { formatDate } from '@/lib/formatters'
import { installers, jobs } from '@/data'
import type { Installer, PenaltyFlag } from '@/data/types'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Tabs } from '@/components/ui/Tabs'
import { DataTable } from '@/components/data-display/DataTable'
import InstallerAvatar from '@/components/domain/InstallerAvatar'
import StatusBadge from '@/components/domain/StatusBadge'

const RANK_COLORS: Record<string, string> = {
  A: 'bg-primary-500 text-white',
  B: 'bg-accent text-white',
  C: 'bg-success text-white',
  D: 'bg-text-secondary text-white',
}

const RANK_LABELS: Record<string, string> = {
  A: 'Elite',
  B: 'Advanced',
  C: 'Standard',
  D: 'Helper',
}

const PENALTY_LABELS: Record<string, string> = {
  'late-clock-in': 'Late Clock-In',
  'missing-photos': 'Missing Photos',
  'incomplete-cleanup': 'Incomplete Cleanup',
  'safety-violation': 'Safety Violation',
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={14}
          className={cn(
            i < Math.floor(rating)
              ? 'fill-warning text-warning'
              : 'fill-gray-200 text-gray-200'
          )}
        />
      ))}
      <span className="ml-0.5 text-xs text-text-secondary">
        {rating.toFixed(1)}
      </span>
    </div>
  )
}

export default function InstallersPage() {
  const [filter, setFilter] = useState('all')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filteredInstallers = useMemo(() => {
    switch (filter) {
      case 'available':
        return installers.filter((i) => i.status === 'available')
      case 'on-job':
        return installers.filter((i) => i.status === 'on-job')
      case 'inactive':
        return installers.filter((i) => i.status === 'offline')
      default:
        return installers
    }
  }, [filter])

  const filterTabs = useMemo(
    () => [
      { label: 'All', value: 'all', count: installers.length },
      {
        label: 'Available',
        value: 'available',
        count: installers.filter((i) => i.status === 'available').length,
      },
      {
        label: 'On Job',
        value: 'on-job',
        count: installers.filter((i) => i.status === 'on-job').length,
      },
      {
        label: 'Inactive',
        value: 'inactive',
        count: installers.filter((i) => i.status === 'offline').length,
      },
    ],
    []
  )

  const getInstallerJobs = (installerId: string) =>
    jobs.filter((j) => j.assignedInstallers.includes(installerId))

  const columns = [
    {
      key: 'name',
      header: 'Installer',
      render: (item: Installer) => (
        <div className="flex items-center gap-3">
          <InstallerAvatar
            name={item.name}
            avatar={item.avatar}
            rank={item.rank}
            status={item.status}
            showRank
          />
          <div>
            <p className="text-sm font-medium text-text-primary">{item.name}</p>
            <p className="text-xs text-text-secondary">{item.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'rank',
      header: 'Rank',
      render: (item: Installer) => (
        <span
          className={cn(
            'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
            RANK_COLORS[item.rank]
          )}
        >
          {item.rank} - {RANK_LABELS[item.rank]}
        </span>
      ),
    },
    {
      key: 'specialties',
      header: 'Specialties',
      render: (item: Installer) => (
        <div className="flex flex-wrap gap-1">
          {item.specialties.map((s) => (
            <Badge key={s} variant="default" size="sm">
              {s}
            </Badge>
          ))}
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (item: Installer) => <StatusBadge status={item.status} />,
    },
    {
      key: 'completedJobs',
      header: 'Jobs Done',
      sortable: true,
      render: (item: Installer) => (
        <span className="text-sm text-text-primary">{item.completedJobs}</span>
      ),
    },
    {
      key: 'rating',
      header: 'Rating',
      sortable: true,
      render: (item: Installer) => <StarRating rating={item.rating} />,
    },
    {
      key: 'payRate',
      header: 'Pay Rate',
      sortable: true,
      render: (item: Installer) => (
        <span className="text-sm text-text-primary">${item.payRate}/hr</span>
      ),
    },
    {
      key: 'available',
      header: 'Available',
      render: (item: Installer) => (
        <span
          className={cn(
            'text-sm font-medium',
            item.available ? 'text-success' : 'text-text-secondary'
          )}
        >
          {item.available ? 'Yes' : 'No'}
        </span>
      ),
    },
    {
      key: 'expand',
      header: '',
      render: (item: Installer) => (
        <button
          onClick={(e) => {
            e.stopPropagation()
            setExpandedId(expandedId === item.id ? null : item.id)
          }}
          className="rounded p-1 text-text-secondary hover:bg-gray-100"
        >
          {expandedId === item.id ? (
            <ChevronUp size={16} />
          ) : (
            <ChevronDown size={16} />
          )}
        </button>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-display text-2xl font-semibold text-navy">
          Installers
        </h1>
        <Button variant="primary" icon={UserPlus}>
          Add Installer
        </Button>
      </div>

      {/* Filter tabs */}
      <Tabs items={filterTabs} value={filter} onChange={setFilter} />

      {/* Table */}
      <Card variant="bordered" padding="none">
        <DataTable
          columns={columns}
          data={filteredInstallers}
          onRowClick={(item) => {
            setExpandedId(expandedId === item.id ? null : item.id)
          }}
        />
      </Card>

      {/* Expanded detail panel */}
      {expandedId && (
        <Card variant="elevated" padding="md" className="border border-primary-500/20">
          {(() => {
            const installer = installers.find((i) => i.id === expandedId)
            if (!installer) return null
            const installerJobs = getInstallerJobs(installer.id)

            return (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <InstallerAvatar
                      name={installer.name}
                      avatar={installer.avatar}
                      rank={installer.rank}
                      size="lg"
                      status={installer.status}
                      showRank
                    />
                    <div>
                      <h3 className="font-display text-lg font-semibold text-text-primary">
                        {installer.name}
                      </h3>
                      <p className="text-sm text-text-secondary">
                        {installer.phone} | {installer.email}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setExpandedId(null)}
                    className="text-sm text-text-secondary hover:text-text-primary"
                  >
                    Close
                  </button>
                </div>

                {/* Performance Stats */}
                <div>
                  <h4 className="mb-3 text-sm font-semibold text-text-primary">
                    Performance Stats
                  </h4>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                    <div className="rounded-card bg-gray-50 p-3 text-center">
                      <div className="flex items-center justify-center gap-1 text-text-secondary">
                        <Clock size={14} />
                        <span className="text-xs">On-Time Rate</span>
                      </div>
                      <p className="mt-1 text-xl font-semibold text-text-primary">
                        {installer.onTimeRate}%
                      </p>
                    </div>
                    <div className="rounded-card bg-gray-50 p-3 text-center">
                      <div className="flex items-center justify-center gap-1 text-text-secondary">
                        <Camera size={14} />
                        <span className="text-xs">Photo Compliance</span>
                      </div>
                      <p className="mt-1 text-xl font-semibold text-text-primary">
                        {installer.photoComplianceRate}%
                      </p>
                    </div>
                    <div className="rounded-card bg-gray-50 p-3 text-center">
                      <div className="flex items-center justify-center gap-1 text-text-secondary">
                        <Briefcase size={14} />
                        <span className="text-xs">Jobs Done</span>
                      </div>
                      <p className="mt-1 text-xl font-semibold text-text-primary">
                        {installer.completedJobs}
                      </p>
                    </div>
                    <div className="rounded-card bg-gray-50 p-3 text-center">
                      <div className="flex items-center justify-center gap-1 text-text-secondary">
                        <Star size={14} />
                        <span className="text-xs">Rating</span>
                      </div>
                      <p className="mt-1 text-xl font-semibold text-text-primary">
                        {installer.rating.toFixed(1)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Penalty Log */}
                <div>
                  <h4 className="mb-3 text-sm font-semibold text-text-primary">
                    Penalty Log ({installer.penalties.length})
                  </h4>
                  {installer.penalties.length === 0 ? (
                    <p className="text-sm text-text-secondary">
                      No penalties on record.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {installer.penalties.map((pen: PenaltyFlag) => (
                        <div
                          key={pen.id}
                          className={cn(
                            'flex items-start gap-3 rounded-card border p-3',
                            pen.severity === 'critical'
                              ? 'border-error/30 bg-error-light'
                              : 'border-warning/30 bg-warning-light'
                          )}
                        >
                          <AlertTriangle
                            size={16}
                            className={
                              pen.severity === 'critical'
                                ? 'mt-0.5 text-error'
                                : 'mt-0.5 text-warning'
                            }
                          />
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-text-primary">
                                {PENALTY_LABELS[pen.type]}
                              </span>
                              <StatusBadge status={pen.severity} />
                              {pen.resolved && (
                                <Badge variant="success" size="sm">
                                  Resolved
                                </Badge>
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-text-secondary">
                              {pen.description}
                            </p>
                            <p className="mt-1 text-xs text-text-secondary">
                              {formatDate(pen.date)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Current/Recent Jobs */}
                <div>
                  <h4 className="mb-3 text-sm font-semibold text-text-primary">
                    Jobs ({installerJobs.length})
                  </h4>
                  {installerJobs.length === 0 ? (
                    <p className="text-sm text-text-secondary">
                      No jobs assigned.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {installerJobs.map((job) => (
                        <div
                          key={job.id}
                          className="flex items-center justify-between rounded-card border border-border p-3"
                        >
                          <div>
                            <p className="text-sm font-medium text-text-primary">
                              {job.title}
                            </p>
                            <p className="text-xs text-text-secondary">
                              {job.clientName} - {job.address}
                            </p>
                          </div>
                          <StatusBadge status={job.status} />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )
          })()}
        </Card>
      )}
    </div>
  )
}
