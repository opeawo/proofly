import { useState, useMemo } from 'react'
import {
  DollarSign,
  Clock,
  AlertCircle,
  TrendingUp,
  Send,
  Plus,
  Eye,
} from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/formatters'
import { payments } from '@/data'
import type { PaymentWithContext } from '@/data/payments'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Tabs } from '@/components/ui/Tabs'
import { StatsCard } from '@/components/data-display/StatsCard'
import { DataTable } from '@/components/data-display/DataTable'
import StatusBadge from '@/components/domain/StatusBadge'

const METHOD_LABELS: Record<string, string> = {
  stripe: 'Stripe',
  paypal: 'PayPal',
  ach: 'ACH',
  check: 'Check',
  cash: 'Cash',
}

export default function PaymentsPage() {
  const [filter, setFilter] = useState('all')

  const stats = useMemo(() => {
    const totalCollected = payments
      .filter((p) => p.status === 'paid')
      .reduce((sum, p) => sum + p.amount, 0)

    const outstanding = payments
      .filter((p) => p.status === 'pending')
      .reduce((sum, p) => sum + p.amount, 0)

    const overdue = payments
      .filter((p) => p.status === 'overdue')
      .reduce((sum, p) => sum + p.amount, 0)

    const paidPayments = payments.filter((p) => p.status === 'paid')
    const avgJobValue =
      paidPayments.length > 0
        ? paidPayments.reduce((sum, p) => sum + p.amount, 0) /
          paidPayments.length
        : 0

    return { totalCollected, outstanding, overdue, avgJobValue }
  }, [])

  const filteredPayments = useMemo(() => {
    if (filter === 'all') return payments
    return payments.filter((p) => p.status === filter)
  }, [filter])

  const filterTabs = useMemo(
    () => [
      { label: 'All', value: 'all', count: payments.length },
      {
        label: 'Paid',
        value: 'paid',
        count: payments.filter((p) => p.status === 'paid').length,
      },
      {
        label: 'Pending',
        value: 'pending',
        count: payments.filter((p) => p.status === 'pending').length,
      },
      {
        label: 'Overdue',
        value: 'overdue',
        count: payments.filter((p) => p.status === 'overdue').length,
      },
    ],
    []
  )

  const columns = [
    {
      key: 'jobName',
      header: 'Job Name',
      render: (item: PaymentWithContext) => (
        <div>
          <p className="text-sm font-medium text-text-primary">
            {item.jobName}
          </p>
          <p className="text-xs text-text-secondary">{item.description}</p>
        </div>
      ),
    },
    {
      key: 'clientName',
      header: 'Client',
      render: (item: PaymentWithContext) => (
        <span className="text-sm text-text-primary">{item.clientName}</span>
      ),
    },
    {
      key: 'amount',
      header: 'Amount',
      sortable: true,
      render: (item: PaymentWithContext) => (
        <span className="text-sm font-semibold text-text-primary">
          {formatCurrency(item.amount)}
        </span>
      ),
    },
    {
      key: 'method',
      header: 'Method',
      render: (item: PaymentWithContext) => (
        <Badge variant="default" size="sm">
          {METHOD_LABELS[item.method]}
        </Badge>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (item: PaymentWithContext) => (
        <StatusBadge status={item.status} />
      ),
    },
    {
      key: 'dueDate',
      header: 'Due Date',
      sortable: true,
      render: (item: PaymentWithContext) => (
        <span className="text-sm text-text-secondary">
          {formatDate(item.dueDate)}
        </span>
      ),
    },
    {
      key: 'paidDate',
      header: 'Paid Date',
      render: (item: PaymentWithContext) => (
        <span className="text-sm text-text-secondary">
          {item.paidDate ? formatDate(item.paidDate) : '--'}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (item: PaymentWithContext) => (
        <div className="flex items-center gap-2">
          {item.status === 'pending' && (
            <Button variant="outline" size="sm" icon={Send}>
              Send Reminder
            </Button>
          )}
          {item.status === 'overdue' && (
            <Button variant="outline" size="sm" icon={Plus}>
              Apply Late Fee
            </Button>
          )}
          {item.status === 'paid' && (
            <Button variant="ghost" size="sm" icon={Eye}>
              View
            </Button>
          )}
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <h1 className="font-display text-2xl font-semibold text-navy">
        Payments
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Collected"
          value={formatCurrency(stats.totalCollected)}
          change="+12% vs last month"
          changeType="positive"
          icon={DollarSign}
          iconColor="bg-success-light text-success"
        />
        <StatsCard
          title="Outstanding"
          value={formatCurrency(stats.outstanding)}
          icon={Clock}
          iconColor="bg-warning-light text-warning"
        />
        <StatsCard
          title="Overdue"
          value={formatCurrency(stats.overdue)}
          icon={AlertCircle}
          iconColor="bg-error-light text-error"
        />
        <StatsCard
          title="Avg Payment"
          value={formatCurrency(stats.avgJobValue)}
          icon={TrendingUp}
          iconColor="bg-primary-50 text-primary-500"
        />
      </div>

      {/* Filter tabs */}
      <Tabs items={filterTabs} value={filter} onChange={setFilter} />

      {/* Table */}
      <Card variant="bordered" padding="none">
        <DataTable
          columns={columns}
          data={filteredPayments}
          emptyMessage="No payments found for this filter."
        />
      </Card>
    </div>
  )
}
