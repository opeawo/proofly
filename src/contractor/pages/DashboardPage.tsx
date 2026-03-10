import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Briefcase, Users, CreditCard, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/cn'
import { formatCurrency, timeAgo } from '@/lib/formatters'
import { orders, installers, activityLog } from '@/data'
import type { Order, OrderStatus } from '@/data/types'
import { Card } from '@/components/ui/Card'
import { StatsCard } from '@/components/data-display/StatsCard'
import KanbanBoard from '@/components/data-display/KanbanBoard'
import ActivityFeed from '@/components/data-display/ActivityFeed'
import OrderCard from '@/components/domain/OrderCard'
import InstallerAvatar from '@/components/domain/InstallerAvatar'

const KANBAN_COLUMNS: { id: OrderStatus; title: string; color: string }[] = [
  { id: 'lead', title: 'Leads', color: 'bg-gray-400' },
  { id: 'scoping', title: 'Scoping', color: 'bg-primary-500' },
  { id: 'scheduled', title: 'Scheduled', color: 'bg-primary-500' },
  { id: 'in-progress', title: 'In Progress', color: 'bg-accent' },
  { id: 'closing', title: 'Closing', color: 'bg-warning' },
  { id: 'completed', title: 'Completed', color: 'bg-success' },
]

const statusTextMap: Record<string, string> = {
  available: 'Available',
  'on-job': 'On Job',
  offline: 'Offline',
}

export default function DashboardPage() {
  const navigate = useNavigate()

  const columns = useMemo(() => {
    return KANBAN_COLUMNS.map((col) => ({
      id: col.id,
      title: col.title,
      color: col.color,
      items: orders.filter((o) => o.status === col.id),
    }))
  }, [])

  const activeJobsCount = orders.filter(
    (o) => o.status === 'in-progress' || o.status === 'scheduled'
  ).length

  const crewOnlineCount = installers.filter(
    (i) => i.status === 'available' || i.status === 'on-job'
  ).length

  const pendingPayments = orders.reduce((sum, order) => {
    return sum + (order.totalAmount - order.paidAmount)
  }, 0)

  const closingTodayCount = orders.filter(
    (o) => o.status === 'closing'
  ).length

  return (
    <div className="space-y-8">
      {/* Dashboard Header */}
      <div>
        <h1 className="font-display text-2xl font-semibold text-navy">
          Good morning, Aaron
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Tuesday, March 10, 2026
        </p>
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Active Jobs"
          value={activeJobsCount}
          icon={Briefcase}
          iconColor="bg-primary-50 text-primary-500"
        />
        <StatsCard
          title="Crew Online Now"
          value={crewOnlineCount}
          icon={Users}
          iconColor="bg-success-light text-success"
        />
        <StatsCard
          title="Pending Payments"
          value={formatCurrency(pendingPayments)}
          icon={CreditCard}
          iconColor="bg-warning-light text-warning"
        />
        <StatsCard
          title="Jobs Closing Today"
          value={closingTodayCount}
          icon={CheckCircle2}
          iconColor="bg-navy/10 text-navy"
        />
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left: Kanban + Activity Feed */}
        <div className="space-y-8 lg:col-span-2">
          {/* Job Pipeline / Kanban */}
          <section>
            <h2 className="mb-4 font-display text-lg font-semibold text-navy">
              Job Pipeline
            </h2>
            <KanbanBoard<Order>
              columns={columns}
              renderCard={(order) => (
                <OrderCard
                  jobName={order.jobName}
                  clientName={order.client.name}
                  address={order.client.address}
                  status={order.status}
                  totalAmount={order.totalAmount}
                  photoCount={order.photos.length}
                  lastActivity={
                    order.timeline.length > 0
                      ? timeAgo(order.timeline[order.timeline.length - 1].timestamp)
                      : undefined
                  }
                  progress={order.progress}
                  onClick={() => navigate(`/app/orders/${order.id}`)}
                />
              )}
            />
          </section>

          {/* Recent Activity */}
          <section>
            <h2 className="mb-4 font-display text-lg font-semibold text-navy">
              Recent Activity
            </h2>
            <Card variant="bordered" padding="md">
              <ActivityFeed items={activityLog} maxItems={10} />
            </Card>
          </section>
        </div>

        {/* Right: Crew Status Panel */}
        <div>
          <section>
            <h2 className="mb-4 font-display text-lg font-semibold text-navy">
              Crew Status
            </h2>
            <Card variant="bordered" padding="md">
              <div className="space-y-4">
                {installers.map((installer) => {
                  const currentOrder = installer.currentJobId
                    ? orders.find((o) =>
                        o.assignedInstallers.includes(installer.id) &&
                        o.status === 'in-progress'
                      )
                    : null

                  return (
                    <div
                      key={installer.id}
                      className="flex items-center gap-3"
                    >
                      <InstallerAvatar
                        name={installer.name}
                        avatar={installer.avatar}
                        rank={installer.rank}
                        size="md"
                        status={installer.status}
                      />

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-text-primary">
                          {installer.name}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-text-secondary">
                          <span
                            className={cn(
                              installer.status === 'available' && 'text-success',
                              installer.status === 'on-job' && 'text-accent',
                              installer.status === 'offline' && 'text-text-secondary'
                            )}
                          >
                            {statusTextMap[installer.status]}
                          </span>
                          {currentOrder && (
                            <>
                              <span className="text-border">|</span>
                              <span className="truncate">
                                {currentOrder.jobName}
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      <span className="shrink-0 text-xs text-text-secondary">
                        {installer.clockInTime
                          ? timeAgo(installer.clockInTime)
                          : 'Offline'}
                      </span>
                    </div>
                  )
                })}
              </div>
            </Card>
          </section>
        </div>
      </div>
    </div>
  )
}
