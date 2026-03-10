import { useMemo } from 'react'
import {
  Target,
  DollarSign,
  CheckCircle2,
  Trophy,
  Star,
  Download,
} from 'lucide-react'
import { cn } from '@/lib/cn'
import { formatCurrency } from '@/lib/formatters'
import { installers } from '@/data'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { DataTable } from '@/components/data-display/DataTable'
import InstallerAvatar from '@/components/domain/InstallerAvatar'

// Mock time entries
const timeEntries = [
  { id: 'te-01', installerId: 'inst-001', installerName: 'Marcus Rivera', job: 'Rodriguez Kitchen Remodel', clockIn: '2026-03-10T07:15:00', clockOut: '2026-03-10T16:20:00', hours: 9.08, photos: 4, flags: [] },
  { id: 'te-02', installerId: 'inst-003', installerName: 'James Wilson', job: 'Johnson Deck Build', clockIn: '2026-03-10T07:45:00', clockOut: '2026-03-10T16:30:00', hours: 8.75, photos: 2, flags: ['Late start'] },
  { id: 'te-03', installerId: 'inst-005', installerName: 'Tyler Brooks', job: 'Johnson Deck Build', clockIn: '2026-03-10T08:00:00', clockOut: '2026-03-10T15:45:00', hours: 7.75, photos: 1, flags: ['Low photo count'] },
  { id: 'te-04', installerId: 'inst-001', installerName: 'Marcus Rivera', job: 'Rodriguez Kitchen Remodel', clockIn: '2026-03-07T07:05:00', clockOut: '2026-03-07T16:10:00', hours: 9.08, photos: 3, flags: [] },
  { id: 'te-05', installerId: 'inst-002', installerName: 'Sarah Chen', job: 'Smith Bathroom - Walkthrough Prep', clockIn: '2026-03-07T08:00:00', clockOut: '2026-03-07T12:30:00', hours: 4.5, photos: 5, flags: [] },
  { id: 'te-06', installerId: 'inst-004', installerName: 'Carlos Mendez', job: 'Rodriguez Kitchen Remodel', clockIn: '2026-03-07T07:30:00', clockOut: '2026-03-07T16:00:00', hours: 8.5, photos: 2, flags: [] },
  { id: 'te-07', installerId: 'inst-003', installerName: 'James Wilson', job: 'Johnson Deck Build', clockIn: '2026-03-06T07:40:00', clockOut: '2026-03-06T16:15:00', hours: 8.58, photos: 3, flags: [] },
  { id: 'te-08', installerId: 'inst-002', installerName: 'Sarah Chen', job: 'Smith Bathroom - Final Fixtures', clockIn: '2026-03-05T07:00:00', clockOut: '2026-03-05T15:30:00', hours: 8.5, photos: 4, flags: [] },
  { id: 'te-09', installerId: 'inst-001', installerName: 'Marcus Rivera', job: 'Rodriguez Kitchen Remodel', clockIn: '2026-03-05T07:10:00', clockOut: '2026-03-05T16:20:00', hours: 9.17, photos: 3, flags: [] },
  { id: 'te-10', installerId: 'inst-005', installerName: 'Tyler Brooks', job: 'Johnson Deck Build', clockIn: '2026-03-05T09:00:00', clockOut: '2026-03-05T14:30:00', hours: 5.5, photos: 0, flags: ['No photos', 'Late start'] },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={12}
          className={cn(
            i < Math.floor(rating)
              ? 'fill-warning text-warning'
              : 'fill-gray-200 text-gray-200'
          )}
        />
      ))}
    </div>
  )
}

export default function PerformancePage() {
  // Leaderboard
  const leaderboard = useMemo(() => {
    return [...installers]
      .map((inst) => ({
        ...inst,
        overallScore:
          inst.completedJobs * 0.3 +
          inst.onTimeRate * 0.3 +
          inst.photoComplianceRate * 0.2 +
          inst.rating * 5,
      }))
      .sort((a, b) => b.overallScore - a.overallScore)
  }, [])

  // Time table columns
  const timeColumns = [
    {
      key: 'installerName',
      header: 'Installer',
      render: (item: (typeof timeEntries)[0]) => {
        const inst = installers.find((i) => i.id === item.installerId)
        return (
          <div className="flex items-center gap-2">
            {inst && (
              <InstallerAvatar
                name={inst.name}
                avatar={inst.avatar}
                rank={inst.rank}
                size="sm"
              />
            )}
            <span className="text-sm font-medium text-text-primary">
              {item.installerName}
            </span>
          </div>
        )
      },
    },
    {
      key: 'job',
      header: 'Job',
      render: (item: (typeof timeEntries)[0]) => (
        <span className="text-sm text-text-primary">{item.job}</span>
      ),
    },
    {
      key: 'clockIn',
      header: 'Clock In',
      render: (item: (typeof timeEntries)[0]) => (
        <span className="text-sm text-text-secondary">
          {new Date(item.clockIn).toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          })}
        </span>
      ),
    },
    {
      key: 'clockOut',
      header: 'Clock Out',
      render: (item: (typeof timeEntries)[0]) => (
        <span className="text-sm text-text-secondary">
          {new Date(item.clockOut).toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          })}
        </span>
      ),
    },
    {
      key: 'hours',
      header: 'Hours',
      sortable: true,
      render: (item: (typeof timeEntries)[0]) => (
        <span className="text-sm font-medium text-text-primary">
          {item.hours.toFixed(1)}h
        </span>
      ),
    },
    {
      key: 'photos',
      header: 'Photos',
      render: (item: (typeof timeEntries)[0]) => (
        <span
          className={cn(
            'text-sm font-medium',
            item.photos === 0 ? 'text-error' : 'text-text-primary'
          )}
        >
          {item.photos}
        </span>
      ),
    },
    {
      key: 'flags',
      header: 'Flags',
      render: (item: (typeof timeEntries)[0]) =>
        item.flags.length === 0 ? (
          <span className="text-xs text-text-secondary">--</span>
        ) : (
          <div className="flex flex-wrap gap-1">
            {item.flags.map((f) => (
              <Badge key={f} variant="warning" size="sm">
                {f}
              </Badge>
            ))}
          </div>
        ),
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <h1 className="font-display text-2xl font-semibold text-navy">
        Performance
      </h1>

      {/* Section 1: Estimator Performance */}
      <div>
        <h2 className="mb-4 font-display text-lg font-semibold text-text-primary">
          Estimator Performance
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card variant="elevated" padding="md">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success-light">
                <Target size={20} className="text-success" />
              </div>
              <div>
                <p className="text-xs text-text-secondary">Close Rate</p>
                <p className="text-2xl font-semibold text-text-primary">68%</p>
                <p className="text-xs text-success">+5% vs last quarter</p>
              </div>
            </div>
          </Card>
          <Card variant="elevated" padding="md">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-50">
                <DollarSign size={20} className="text-primary-500" />
              </div>
              <div>
                <p className="text-xs text-text-secondary">Avg Ticket</p>
                <p className="text-2xl font-semibold text-text-primary">
                  {formatCurrency(18750)}
                </p>
                <p className="text-xs text-success">+$2,100 vs last quarter</p>
              </div>
            </div>
          </Card>
          <Card variant="elevated" padding="md">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-warning-light">
                <CheckCircle2 size={20} className="text-warning" />
              </div>
              <div>
                <p className="text-xs text-text-secondary">
                  Estimate Accuracy
                </p>
                <p className="text-2xl font-semibold text-text-primary">92%</p>
                <p className="text-xs text-text-secondary">Steady</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Section 2: Installer Leaderboard */}
      <div>
        <h2 className="mb-4 font-display text-lg font-semibold text-text-primary">
          Installer Leaderboard
        </h2>
        <Card variant="bordered" padding="none">
          {/* Desktop table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                    Rank
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                    Installer
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                    Jobs Done
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                    On-Time %
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                    Photo %
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                    Client Rating
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                    Overall Score
                  </th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((inst, idx) => (
                  <tr
                    key={inst.id}
                    className={cn(
                      'border-b border-border transition-colors hover:bg-gray-50',
                      idx === 0 && 'bg-warning-light/30'
                    )}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-text-primary">
                          #{idx + 1}
                        </span>
                        {idx === 0 && (
                          <Trophy
                            size={16}
                            className="fill-warning text-warning"
                          />
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <InstallerAvatar
                          name={inst.name}
                          avatar={inst.avatar}
                          rank={inst.rank}
                          size="sm"
                          showRank
                        />
                        <span className="text-sm font-medium text-text-primary">
                          {inst.name}
                        </span>
                        {idx === 0 && (
                          <Badge
                            variant="warning"
                            size="sm"
                            className="bg-warning/20 text-warning"
                          >
                            Top Performer
                          </Badge>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-text-primary">
                      {inst.completedJobs}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          'text-sm font-medium',
                          inst.onTimeRate >= 95
                            ? 'text-success'
                            : inst.onTimeRate >= 85
                              ? 'text-warning'
                              : 'text-error'
                        )}
                      >
                        {inst.onTimeRate}%
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          'text-sm font-medium',
                          inst.photoComplianceRate >= 95
                            ? 'text-success'
                            : inst.photoComplianceRate >= 85
                              ? 'text-warning'
                              : 'text-error'
                        )}
                      >
                        {inst.photoComplianceRate}%
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <StarRating rating={inst.rating} />
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-bold text-text-primary">
                        {inst.overallScore.toFixed(0)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="space-y-3 p-4 md:hidden">
            {leaderboard.map((inst, idx) => (
              <div
                key={inst.id}
                className={cn(
                  'flex items-center gap-3 rounded-card border border-border p-3',
                  idx === 0 && 'border-warning/40 bg-warning-light/30'
                )}
              >
                <span className="text-lg font-bold text-text-secondary">
                  #{idx + 1}
                </span>
                <InstallerAvatar
                  name={inst.name}
                  avatar={inst.avatar}
                  rank={inst.rank}
                  size="sm"
                  showRank
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-text-primary">
                      {inst.name}
                    </span>
                    {idx === 0 && (
                      <Trophy size={14} className="fill-warning text-warning" />
                    )}
                  </div>
                  <p className="text-xs text-text-secondary">
                    {inst.completedJobs} jobs | {inst.onTimeRate}% on-time |
                    Score: {inst.overallScore.toFixed(0)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Section 3: Time Tracking */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-text-primary">
            Time Tracking
          </h2>
          <Button variant="outline" size="sm" icon={Download}>
            Export CSV
          </Button>
        </div>
        <Card variant="bordered" padding="none">
          <DataTable
            columns={timeColumns}
            data={timeEntries as any[]}
          />
        </Card>
      </div>
    </div>
  )
}
