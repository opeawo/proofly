import { useState, useMemo } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  ChevronLeft,
  Share2,
  FileText,
  Send,
  Eye,
  CheckCircle2,
  ClipboardList,
  Camera,
  Flag,
} from 'lucide-react'
import { cn } from '@/lib/cn'
import { orders, installers } from '@/data'
import {
  formatCurrency,
  formatCurrencyPrecise,
  formatDate,
  formatPhone,
} from '@/lib/formatters'
import {
  Button,
  Card,
  Badge,
  Tabs,
  ProgressBar,
  Avatar,
  EmptyState,
  Textarea,
} from '@/components/ui'
import { StatusBadge } from '@/components/domain'
import { DataTable } from '@/components/data-display'
import type { Column } from '@/components/data-display'
import Timeline from '@/components/data-display/Timeline'
import PhotoGrid from '@/components/data-display/PhotoGrid'
import type { ScopeItem, Photo, Document, Payment } from '@/data/types'

const detailTabs = [
  { label: 'Scope', value: 'scope' },
  { label: 'Photos', value: 'photos' },
  { label: 'Documents', value: 'documents' },
  { label: 'Timeline', value: 'timeline' },
  { label: 'Payments', value: 'payments' },
]

const photoFilterOptions = ['all', 'before', 'during', 'after', 'flagged'] as const
type PhotoFilter = (typeof photoFilterOptions)[number]

const documentTypeLabels: Record<string, string> = {
  contract: 'Contract',
  'work-auth': 'Work Auth',
  'change-order': 'Change Order',
  'progress-payment': 'Progress Payment',
  completion: 'Completion',
  warranty: 'Warranty',
  'lien-waiver': 'Lien Waiver',
  notice: 'Notice',
}

const paymentMethodLabels: Record<string, string> = {
  stripe: 'Stripe',
  paypal: 'PayPal',
  ach: 'ACH',
  check: 'Check',
  cash: 'Cash',
}

export default function OrderDetailPage() {
  const { orderId } = useParams<{ orderId: string }>()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('scope')
  const [photoFilter, setPhotoFilter] = useState<PhotoFilter>('all')

  const order = orders.find((o) => o.id === orderId)

  // Resolve assigned installers
  const assignedInstallers = useMemo(() => {
    if (!order) return []
    return order.assignedInstallers
      .map((id) => installers.find((inst) => inst.id === id))
      .filter(Boolean) as typeof installers
  }, [order])

  // Photo filter counts + filtered photos
  const photoCounts = useMemo(() => {
    if (!order) return { all: 0, before: 0, during: 0, after: 0, flagged: 0 }
    const photos = order.photos
    return {
      all: photos.length,
      before: photos.filter((p) => p.category === 'before').length,
      during: photos.filter((p) => p.category === 'during').length,
      after: photos.filter((p) => p.category === 'after').length,
      flagged: photos.filter((p) => p.flagged).length,
    }
  }, [order])

  const filteredPhotos = useMemo(() => {
    if (!order) return []
    if (photoFilter === 'all') return order.photos
    if (photoFilter === 'flagged') return order.photos.filter((p) => p.flagged)
    return order.photos.filter((p) => p.category === photoFilter)
  }, [order, photoFilter])

  // Timeline events sorted newest first
  const sortedTimeline = useMemo(() => {
    if (!order) return []
    return [...order.timeline].sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )
  }, [order])

  // Payment summary
  const paymentSummary = useMemo(() => {
    if (!order) return { total: 0, paid: 0, remaining: 0, percentPaid: 0 }
    const total = order.totalAmount
    const paid = order.paidAmount
    const remaining = total - paid
    const percentPaid = total > 0 ? Math.round((paid / total) * 100) : 0
    return { total, paid, remaining, percentPaid }
  }, [order])

  // Scope subtotal
  const scopeSubtotal = useMemo(() => {
    if (!order) return 0
    return order.scope.reduce((sum, item) => sum + item.total, 0)
  }, [order])

  if (!order) {
    return (
      <div className="space-y-6">
        <Link
          to="/app/orders"
          className="inline-flex items-center gap-1 text-sm text-text-secondary hover:text-text-primary transition-colors"
        >
          <ChevronLeft size={16} />
          Back to Orders
        </Link>
        <EmptyState
          icon={ClipboardList}
          title="Order not found"
          description="The order you're looking for doesn't exist or may have been removed."
          action={
            <Button variant="secondary" onClick={() => navigate('/app/orders')}>
              View All Orders
            </Button>
          }
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link
        to="/app/orders"
        className="inline-flex items-center gap-1 text-sm text-text-secondary hover:text-text-primary transition-colors"
      >
        <ChevronLeft size={16} />
        Back to Orders
      </Link>

      {/* Header section */}
      <Card variant="bordered" padding="md">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3 flex-1">
            {/* Job name + status */}
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-display text-xl font-semibold text-navy">
                {order.jobName}
              </h1>
              <StatusBadge status={order.status} />
            </div>

            {/* Progress bar */}
            <ProgressBar value={order.progress} size="sm" showLabel />

            {/* Client info */}
            <div className="grid grid-cols-1 gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
              <div>
                <span className="text-text-secondary">Client: </span>
                <span className="text-text-primary font-medium">{order.client.name}</span>
              </div>
              <div>
                <span className="text-text-secondary">Phone: </span>
                <span className="text-text-primary">{formatPhone(order.client.phone)}</span>
              </div>
              <div>
                <span className="text-text-secondary">Email: </span>
                <span className="text-text-primary">{order.client.email}</span>
              </div>
              <div>
                <span className="text-text-secondary">Address: </span>
                <span className="text-text-primary">
                  {order.client.address}, {order.client.city}, {order.client.state}{' '}
                  {order.client.zip}
                </span>
              </div>
            </div>

            {/* Assigned installers */}
            {assignedInstallers.length > 0 && (
              <div className="flex items-center gap-3">
                <span className="text-sm text-text-secondary">Assigned:</span>
                <div className="flex items-center gap-2 flex-wrap">
                  {assignedInstallers.map((installer) => (
                    <div key={installer.id} className="flex items-center gap-1.5">
                      <Avatar
                        src={installer.avatar}
                        name={installer.name}
                        size="sm"
                      />
                      <span className="text-sm text-text-primary">{installer.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Share button */}
          <Button variant="secondary" icon={Share2} size="sm">
            Share Client Link
          </Button>
        </div>
      </Card>

      {/* Tabs */}
      <Tabs
        items={detailTabs}
        value={activeTab}
        onChange={setActiveTab}
        variant="underline"
      />

      {/* Tab content */}
      {activeTab === 'scope' && <ScopeTab order={order} subtotal={scopeSubtotal} />}
      {activeTab === 'photos' && (
        <PhotosTab
          photos={filteredPhotos}
          photoFilter={photoFilter}
          setPhotoFilter={setPhotoFilter}
          photoCounts={photoCounts}
        />
      )}
      {activeTab === 'documents' && <DocumentsTab documents={order.documents} />}
      {activeTab === 'timeline' && <TimelineTab events={sortedTimeline} />}
      {activeTab === 'payments' && (
        <PaymentsTab payments={order.payments} summary={paymentSummary} />
      )}
    </div>
  )
}

/* ---------- Tab: Scope ---------- */

function ScopeTab({
  order,
  subtotal,
}: {
  order: (typeof orders)[number]
  subtotal: number
}) {
  const scopeColumns: Column<ScopeItem & Record<string, unknown>>[] = [
    {
      key: 'description',
      header: 'Description',
      className: 'min-w-[200px]',
    },
    {
      key: 'quantity',
      header: 'Qty',
      className: 'w-20 text-right',
      render: (item) => <span className="tabular-nums">{item.quantity}</span>,
    },
    {
      key: 'unit',
      header: 'Unit',
      className: 'w-20',
    },
    {
      key: 'unitPrice',
      header: 'Unit Price',
      className: 'w-28 text-right',
      render: (item) => (
        <span className="tabular-nums">{formatCurrencyPrecise(item.unitPrice as number)}</span>
      ),
    },
    {
      key: 'total',
      header: 'Total',
      className: 'w-28 text-right',
      render: (item) => (
        <span className="tabular-nums font-medium">
          {formatCurrencyPrecise(item.total as number)}
        </span>
      ),
    },
  ]

  const scopeData = order.scope.map((item) => ({
    ...item,
  })) as (ScopeItem & Record<string, unknown>)[]

  return (
    <div className="space-y-6">
      <Card variant="bordered" padding="none">
        <DataTable columns={scopeColumns} data={scopeData} />

        {/* Footer total */}
        <div className="border-t border-border px-4 py-3 flex justify-end">
          <div className="text-right">
            <span className="text-sm text-text-secondary mr-4">Subtotal</span>
            <span className="text-base font-semibold text-navy tabular-nums">
              {formatCurrencyPrecise(subtotal)}
            </span>
          </div>
        </div>
      </Card>

      {/* Scope Notes */}
      <div>
        <h3 className="text-sm font-medium text-text-primary mb-2">Scope Notes</h3>
        <Textarea
          readOnly
          value="All materials to be contractor-supplied unless otherwise noted. Client to clear kitchen contents prior to demo start date. Waste disposal included in lot pricing. Final color selections confirmed via signed change order."
          className="bg-gray-50 cursor-default"
        />
      </div>
    </div>
  )
}

/* ---------- Tab: Photos ---------- */

function PhotosTab({
  photos,
  photoFilter,
  setPhotoFilter,
  photoCounts,
}: {
  photos: Photo[]
  photoFilter: PhotoFilter
  setPhotoFilter: (f: PhotoFilter) => void
  photoCounts: Record<PhotoFilter, number>
}) {
  return (
    <div className="space-y-4">
      {/* Filter pills */}
      <div className="flex flex-wrap gap-2">
        {photoFilterOptions.map((filter) => {
          const isActive = photoFilter === filter
          const count = photoCounts[filter]
          return (
            <button
              key={filter}
              onClick={() => setPhotoFilter(filter)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors capitalize',
                isActive
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
              )}
            >
              {filter === 'flagged' && <Flag size={12} />}
              {filter}
              <span
                className={cn(
                  'inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-xs font-medium',
                  isActive ? 'bg-white/20 text-white' : 'bg-gray-200 text-text-secondary'
                )}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Photo grid */}
      {photos.length > 0 ? (
        <PhotoGrid photos={photos} columns={3} />
      ) : (
        <EmptyState
          icon={Camera}
          title="No photos"
          description={
            photoFilter === 'all'
              ? 'No photos have been uploaded for this order yet.'
              : `No ${photoFilter} photos found.`
          }
        />
      )}
    </div>
  )
}

/* ---------- Tab: Documents ---------- */

function DocumentsTab({ documents }: { documents: Document[] }) {
  if (documents.length === 0) {
    return (
      <EmptyState
        icon={FileText}
        title="No documents"
        description="No documents have been created for this order yet."
      />
    )
  }

  return (
    <Card variant="bordered" padding="none">
      <div className="divide-y divide-border">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="shrink-0 w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center">
                <FileText size={18} className="text-text-secondary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-text-primary truncate">
                  {doc.name}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <Badge variant="info" size="sm">
                    {documentTypeLabels[doc.type] || doc.type}
                  </Badge>
                  <span className="text-xs text-text-secondary">
                    {formatDate(doc.createdAt)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:shrink-0">
              <StatusBadge status={doc.status} />

              {doc.status === 'signed' && doc.signedBy && (
                <span className="inline-flex items-center gap-1 text-xs text-success">
                  <CheckCircle2 size={14} />
                  {doc.signedBy}
                  {doc.signedAt && (
                    <span className="text-text-secondary"> &middot; {formatDate(doc.signedAt)}</span>
                  )}
                </span>
              )}

              {(doc.status === 'draft' || doc.status === 'sent') && (
                <Button variant="primary" size="sm" icon={Send}>
                  Send for Signature
                </Button>
              )}

              {doc.status === 'signed' && (
                <Button variant="outline" size="sm" icon={Eye}>
                  View
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

/* ---------- Tab: Timeline ---------- */

function TimelineTab({
  events,
}: {
  events: { id: string; type: string; title: string; description: string; timestamp: string; actor: string }[]
}) {
  if (events.length === 0) {
    return (
      <EmptyState
        icon={ClipboardList}
        title="No activity yet"
        description="Timeline events will appear here as work progresses."
      />
    )
  }

  return (
    <Card variant="bordered" padding="md">
      <Timeline items={events} />
    </Card>
  )
}

/* ---------- Tab: Payments ---------- */

function PaymentsTab({
  payments,
  summary,
}: {
  payments: Payment[]
  summary: { total: number; paid: number; remaining: number; percentPaid: number }
}) {
  const paymentColumns: Column<Payment & Record<string, unknown>>[] = [
    {
      key: 'description',
      header: 'Description',
      className: 'min-w-[180px]',
    },
    {
      key: 'amount',
      header: 'Amount',
      className: 'w-28 text-right',
      render: (item) => (
        <span className="tabular-nums font-medium">
          {formatCurrencyPrecise(item.amount as number)}
        </span>
      ),
    },
    {
      key: 'method',
      header: 'Method',
      className: 'w-24',
      render: (item) => (
        <span className="text-sm">{paymentMethodLabels[item.method as string] || item.method}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      className: 'w-28',
      render: (item) => <StatusBadge status={item.status as 'pending' | 'paid' | 'overdue' | 'disputed'} />,
    },
    {
      key: 'dueDate',
      header: 'Due Date',
      className: 'w-32',
      render: (item) => <span className="text-sm">{formatDate(item.dueDate as string)}</span>,
    },
    {
      key: 'paidDate',
      header: 'Paid Date',
      className: 'w-32',
      render: (item) =>
        item.paidDate ? (
          <span className="text-sm text-success">{formatDate(item.paidDate as string)}</span>
        ) : (
          <span className="text-sm text-text-secondary">&mdash;</span>
        ),
    },
  ]

  const paymentData = payments.map((p) => ({ ...p })) as (Payment & Record<string, unknown>)[]

  return (
    <div className="space-y-6">
      {/* Summary card */}
      <Card variant="bordered" padding="md">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-4">
          <div>
            <p className="text-xs font-medium uppercase text-text-secondary">Total</p>
            <p className="text-xl font-semibold text-navy tabular-nums">
              {formatCurrency(summary.total)}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase text-text-secondary">Paid</p>
            <p className="text-xl font-semibold text-success tabular-nums">
              {formatCurrency(summary.paid)}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase text-text-secondary">Remaining</p>
            <p className="text-xl font-semibold text-warning tabular-nums">
              {formatCurrency(summary.remaining)}
            </p>
          </div>
        </div>
        <ProgressBar
          value={summary.percentPaid}
          color={summary.percentPaid >= 100 ? 'success' : 'primary'}
          showLabel
        />
      </Card>

      {/* Payments table */}
      <Card variant="bordered" padding="none">
        <DataTable columns={paymentColumns} data={paymentData} />
      </Card>

      {/* Send Invoice button */}
      <div className="flex justify-end">
        <Button icon={Send}>Send Invoice</Button>
      </div>
    </div>
  )
}
