import { useState } from 'react'
import { orders, installers } from '@/data'
import { formatCurrency, formatDate } from '@/lib/formatters'
import { cn } from '@/lib/cn'
import { Button, Card, Badge, Tabs, ProgressBar, Input } from '@/components/ui'
import { Textarea } from '@/components/ui'
import { StatusBadge } from '@/components/domain'
import {
  Phone,
  Mail,
  Calendar,
  Users,
  FileText,
  PenLine,
  CreditCard,
  Star,
  CheckCircle2,
  Clock,
  DollarSign,
} from 'lucide-react'

const order = orders.find((o) => o.id === 'order-001')!
const assignedCrew = installers.filter((i) =>
  order.assignedInstallers.includes(i.id)
)

export default function ClientLinkPage() {
  const [photoTab, setPhotoTab] = useState('before')
  const [reviewRating, setReviewRating] = useState(0)
  const [reviewText, setReviewText] = useState('')

  const beforePhotos = order.photos.filter((p) => p.category === 'before')
  const duringPhotos = order.photos.filter((p) => p.category === 'during')
  const afterPhotos = order.photos.filter((p) => p.category === 'after')

  const filteredPhotos =
    photoTab === 'before'
      ? beforePhotos
      : photoTab === 'during'
        ? duringPhotos
        : afterPhotos

  const totalPaid = order.payments
    .filter((p) => p.status === 'paid')
    .reduce((sum, p) => sum + p.amount, 0)
  const totalDue = order.totalAmount - totalPaid

  const isCompleted = order.status === 'completed'

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-8 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-navy">Proofly</h2>
          <span className="text-sm font-medium text-text-secondary">
            Rodriguez Contracting
          </span>
        </header>

        {/* Hero */}
        <div className="mb-8 space-y-4">
          <h1 className="font-display text-2xl font-bold text-navy">
            {order.jobName}
          </h1>
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={order.status} />
            <span className="text-sm text-text-secondary">
              {order.progress}% complete
            </span>
          </div>
          <ProgressBar value={order.progress} size="md" color="primary" />
          <Button variant="secondary" size="sm" icon={Phone}>
            Contact Contractor
          </Button>
        </div>

        {/* Photo Section */}
        <section className="mb-8">
          <h3 className="mb-4 font-display text-lg font-semibold text-navy">
            Project Photos
          </h3>
          <Tabs
            items={[
              {
                label: 'Before',
                value: 'before',
                count: beforePhotos.length,
              },
              {
                label: 'During',
                value: 'during',
                count: duringPhotos.length,
              },
              { label: 'After', value: 'after', count: afterPhotos.length },
            ]}
            value={photoTab}
            onChange={setPhotoTab}
            variant="pill"
            className="mb-4"
          />
          {filteredPhotos.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {filteredPhotos.map((photo) => (
                <div
                  key={photo.id}
                  className="group relative overflow-hidden rounded-card bg-gray-100"
                >
                  <img
                    src={photo.url}
                    alt={photo.caption || 'Project photo'}
                    className="aspect-[4/3] w-full object-cover transition-transform group-hover:scale-105"
                  />
                  {photo.caption && (
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                      <p className="text-xs text-white">{photo.caption}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-card border border-dashed border-border py-12 text-center">
              <p className="text-sm text-text-secondary">
                No {photoTab} photos yet
              </p>
            </div>
          )}
        </section>

        {/* Job Details */}
        <section className="mb-8">
          <h3 className="mb-4 font-display text-lg font-semibold text-navy">
            Job Details
          </h3>
          <Card variant="bordered" padding="md">
            <div className="space-y-6">
              {/* Scope Summary */}
              <div>
                <h4 className="mb-2 text-sm font-semibold text-text-primary">
                  Scope of Work
                </h4>
                <ul className="space-y-1.5">
                  {order.scope.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start gap-2 text-sm text-text-secondary"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-primary-500"
                      />
                      <span>
                        {item.description}
                        {item.quantity > 1 && (
                          <span className="text-text-secondary/60">
                            {' '}
                            ({item.quantity} {item.unit})
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-text-secondary" />
                  <div>
                    <p className="text-xs text-text-secondary">Start Date</p>
                    <p className="text-sm font-medium text-text-primary">
                      {order.startDate
                        ? formatDate(order.startDate)
                        : 'TBD'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-text-secondary" />
                  <div>
                    <p className="text-xs text-text-secondary">Est. Completion</p>
                    <p className="text-sm font-medium text-text-primary">
                      {order.completionDate
                        ? formatDate(order.completionDate)
                        : 'TBD'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Assigned Crew */}
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <Users size={16} className="text-text-secondary" />
                  <h4 className="text-sm font-semibold text-text-primary">
                    Assigned Crew
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {assignedCrew.map((installer) => {
                    const firstName = installer.name.split(' ')[0]
                    return (
                      <Badge key={installer.id} variant="info">
                        {firstName} - Rank {installer.rank}
                      </Badge>
                    )
                  })}
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Documents Section */}
        <section className="mb-8">
          <h3 className="mb-4 font-display text-lg font-semibold text-navy">
            Documents
          </h3>
          <Card variant="bordered" padding="none">
            <ul className="divide-y divide-border">
              {order.documents.map((doc) => (
                <li
                  key={doc.id}
                  className="flex items-center justify-between px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <FileText size={18} className="text-text-secondary" />
                    <div>
                      <p className="text-sm font-medium text-text-primary">
                        {doc.name}
                      </p>
                      <p className="text-xs text-text-secondary">
                        Created {formatDate(doc.createdAt)}
                        {doc.signedAt && ` - Signed ${formatDate(doc.signedAt)}`}
                      </p>
                    </div>
                  </div>
                  <div>
                    {doc.status === 'signed' ? (
                      <Badge variant="success">Signed</Badge>
                    ) : doc.status === 'sent' ? (
                      <Button
                        variant="primary"
                        size="sm"
                        icon={PenLine}
                        onClick={() =>
                          (window.location.href = `/sign/${doc.id}`)
                        }
                      >
                        Sign
                      </Button>
                    ) : (
                      <Badge variant="default">{doc.status}</Badge>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </section>

        {/* Payment Section */}
        <section className="mb-8">
          <h3 className="mb-4 font-display text-lg font-semibold text-navy">
            Payments
          </h3>
          <Card variant="bordered" padding="md">
            <div className="space-y-4">
              {/* Invoice Summary */}
              <div className="space-y-2">
                {order.payments.map((payment) => (
                  <div
                    key={payment.id}
                    className="flex items-center justify-between text-sm"
                  >
                    <div className="flex items-center gap-2">
                      <DollarSign size={14} className="text-text-secondary" />
                      <span className="text-text-primary">
                        {payment.description}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-text-primary">
                        {formatCurrency(payment.amount)}
                      </span>
                      <StatusBadge status={payment.status} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-border pt-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text-secondary">Total Paid</span>
                  <span className="font-medium text-success">
                    {formatCurrency(totalPaid)}
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between text-sm">
                  <span className="font-semibold text-text-primary">
                    Amount Due
                  </span>
                  <span className="font-bold text-navy">
                    {formatCurrency(totalDue)}
                  </span>
                </div>
              </div>

              {/* Pay Buttons */}
              {totalDue > 0 && (
                <div className="flex flex-col gap-2 pt-2 sm:flex-row">
                  <Button variant="primary" icon={CreditCard} className="flex-1">
                    Pay with Card
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Pay with PayPal
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </section>

        {/* Review Section (only for completed) */}
        {isCompleted && (
          <section className="mb-8">
            <h3 className="mb-4 font-display text-lg font-semibold text-navy">
              Leave a Review
            </h3>
            <Card variant="bordered" padding="md">
              <div className="space-y-4">
                {/* Star Rating */}
                <div>
                  <p className="mb-2 text-sm font-medium text-text-primary">
                    How was your experience?
                  </p>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setReviewRating(star)}
                        className="transition-transform hover:scale-110"
                      >
                        <Star
                          size={28}
                          className={cn(
                            'transition-colors',
                            star <= reviewRating
                              ? 'fill-warning text-warning'
                              : 'text-gray-300'
                          )}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Review Text */}
                <Textarea
                  label="Your review"
                  placeholder="Tell us about your experience..."
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                />

                <Button
                  variant="primary"
                  disabled={reviewRating === 0}
                >
                  Submit Review
                </Button>
              </div>
            </Card>
          </section>
        )}

        {/* Footer */}
        <footer className="border-t border-border pt-6 text-center">
          <p className="text-xs text-text-secondary">
            Powered by{' '}
            <span className="font-semibold text-primary-500">Proofly</span> -
            Job documentation and payments for contractors
          </p>
        </footer>
      </div>
    </div>
  )
}
