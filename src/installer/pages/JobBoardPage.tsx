import { useState } from 'react'
import { MapPin, Clock, DollarSign, Calendar, ChevronDown, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Button, Card } from '@/components/ui'
import { jobs, orders } from '@/data'
import { formatDate, formatCurrency } from '@/lib/formatters'

const CURRENT_INSTALLER_ID = 'inst-001'

export default function JobBoardPage() {
  const [expandedJobId, setExpandedJobId] = useState<string | null>(null)

  // Jobs not assigned to the current installer and not completed
  const availableJobs = jobs.filter(
    (j) =>
      !j.assignedInstallers.includes(CURRENT_INSTALLER_ID) &&
      j.status !== 'completed'
  )

  const rankColors: Record<string, string> = {
    A: 'bg-primary-500 text-white',
    B: 'bg-accent text-white',
    C: 'bg-warning text-white',
    D: 'bg-gray-400 text-white',
  }

  const toggleExpand = (jobId: string) => {
    setExpandedJobId((prev) => (prev === jobId ? null : jobId))
  }

  // Get the order for scope info
  const getOrder = (orderId: string) => orders.find((o) => o.id === orderId)

  // Extract city from full address
  const getCity = (address: string) => {
    const parts = address.split(',')
    return parts.length >= 2 ? parts[1].trim() : address
  }

  // Derive job type from title
  const getJobType = (title: string) => {
    const words = title.split(' ')
    // Drop client name (first word) and return the rest
    return words.slice(1).join(' ')
  }

  return (
    <div className="p-4 space-y-4">
      <h1 className="font-display text-xl font-semibold text-navy">
        Available Jobs
      </h1>

      {availableJobs.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-sm text-text-secondary">
            No jobs available right now. Check back later.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {availableJobs.map((job) => {
            const order = getOrder(job.orderId)
            const isExpanded = expandedJobId === job.id
            const scopeSummary = order?.scope
              .slice(0, 3)
              .map((s) => s.description)
              .join('; ')

            return (
              <Card key={job.id} variant="bordered" padding="none">
                {/* Job summary */}
                <div className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-text-primary">
                        {getJobType(job.title)}
                      </p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <MapPin size={12} className="text-text-secondary" />
                        <span className="text-xs text-text-secondary">
                          {getCity(job.address)}
                        </span>
                      </div>
                    </div>
                    <span
                      className={cn(
                        'px-2 py-0.5 rounded-full text-[10px] font-bold flex-shrink-0',
                        rankColors[job.requiredRank]
                      )}
                    >
                      Rank {job.requiredRank}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-text-secondary">
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {job.estimatedDuration}
                    </span>
                    {job.startTime && (
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {formatDate(job.startTime)}
                      </span>
                    )}
                    {job.payEstimate > 0 && (
                      <span className="flex items-center gap-1">
                        <DollarSign size={12} />
                        {formatCurrency(job.payEstimate)}
                      </span>
                    )}
                  </div>

                  <Button
                    variant="secondary"
                    size="sm"
                    fullWidth
                    onClick={() => toggleExpand(job.id)}
                    iconRight={isExpanded ? ChevronUp : ChevronDown}
                  >
                    {isExpanded ? 'Hide Details' : 'View Details'}
                  </Button>
                </div>

                {/* Expanded detail */}
                {isExpanded && (
                  <div className="border-t border-border p-4 space-y-4 bg-ice">
                    {/* Scope summary */}
                    {scopeSummary && (
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-text-secondary uppercase tracking-wider">
                          Scope
                        </p>
                        <p className="text-sm text-text-primary">{scopeSummary}</p>
                        {order && order.scope.length > 3 && (
                          <p className="text-xs text-text-secondary">
                            +{order.scope.length - 3} more items
                          </p>
                        )}
                      </div>
                    )}

                    {/* Required skills */}
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-text-secondary uppercase tracking-wider">
                        Required Skills
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {job.requiredSkills.map((skill) => (
                          <span
                            key={skill}
                            className="bg-sky text-primary-500 rounded-full px-2.5 py-0.5 text-xs font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="space-y-2 pt-1">
                      <Button fullWidth size="lg">
                        Accept Job
                      </Button>
                      <Button variant="outline" fullWidth size="lg">
                        Not Interested
                      </Button>
                    </div>
                  </div>
                )}
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
