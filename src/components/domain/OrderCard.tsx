import { MapPin, Camera, Clock, DollarSign } from 'lucide-react'
import { cn } from '@/lib/cn'
import StatusBadge from './StatusBadge'
import type { OrderStatus } from '@/data/types'
import { formatCurrency } from '@/lib/formatters'

interface OrderCardProps {
  jobName: string
  clientName: string
  address: string
  status: OrderStatus
  totalAmount: number
  photoCount: number
  lastActivity?: string
  progress: number
  onClick?: () => void
  className?: string
}

const borderColorMap: Record<OrderStatus, string> = {
  'lead': 'border-l-gray-300',
  'scoping': 'border-l-primary-500',
  'scheduled': 'border-l-primary-500',
  'in-progress': 'border-l-accent',
  'closing': 'border-l-warning',
  'completed': 'border-l-success',
}

export default function OrderCard({
  jobName,
  clientName,
  address,
  status,
  totalAmount,
  photoCount,
  lastActivity,
  progress,
  onClick,
  className,
}: OrderCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-white rounded-card border border-border border-l-4 p-4 hover:shadow-elevation-1 transition-shadow',
        borderColorMap[status],
        onClick && 'cursor-pointer',
        className
      )}
    >
      <div className="flex items-start justify-between gap-2 mb-1">
        <h3 className="font-display font-semibold text-navy text-sm">{jobName}</h3>
        <StatusBadge status={status} />
      </div>

      <p className="text-sm text-text-primary mb-0.5">{clientName}</p>

      <div className="flex items-center gap-1 text-text-secondary text-xs mb-3">
        <MapPin size={12} />
        <span className="truncate">{address}</span>
      </div>

      {/* Progress bar */}
      {progress > 0 && (
        <div className="mb-3">
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-500 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      <div className="flex items-center justify-between text-xs text-text-secondary">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <Camera size={12} />
            {photoCount}
          </span>
          <span className="flex items-center gap-1">
            <DollarSign size={12} />
            {formatCurrency(totalAmount)}
          </span>
        </div>
        {lastActivity && (
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {lastActivity}
          </span>
        )}
      </div>
    </div>
  )
}
