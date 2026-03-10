import { Phone, Mail, MapPin, Calendar } from 'lucide-react'
import { cn } from '@/lib/cn'
import StatusBadge from './StatusBadge'
import { formatCurrency, formatDate } from '@/lib/formatters'
import type { LeadStatus, LeadSource } from '@/data/types'

interface LeadCardProps {
  clientName: string
  clientPhone: string
  clientEmail: string
  address: string
  jobType: string
  source: LeadSource
  status: LeadStatus
  estimatedValue: number
  createdAt: string
  onClick?: () => void
  className?: string
}

const sourceLabels: Record<LeadSource, string> = {
  website: 'Website',
  referral: 'Referral',
  google: 'Google',
  facebook: 'Facebook',
  manual: 'Manual',
}

export default function LeadCard({
  clientName,
  clientPhone,
  clientEmail,
  address,
  jobType,
  source,
  status,
  estimatedValue,
  createdAt,
  onClick,
  className,
}: LeadCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-white rounded-card border border-border p-4 hover:shadow-elevation-1 transition-shadow',
        onClick && 'cursor-pointer',
        className
      )}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <h3 className="font-medium text-text-primary text-sm">{clientName}</h3>
          <p className="text-xs text-text-secondary">{jobType}</p>
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="space-y-1.5 mb-3">
        <div className="flex items-center gap-1.5 text-xs text-text-secondary">
          <MapPin size={12} />
          <span className="truncate">{address}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-text-secondary">
          <Phone size={12} />
          <span>{clientPhone}</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-text-primary">{formatCurrency(estimatedValue)}</span>
        <div className="flex items-center gap-2 text-text-secondary">
          <span className="bg-gray-100 px-1.5 py-0.5 rounded text-[10px]">{sourceLabels[source]}</span>
          <span>{formatDate(createdAt)}</span>
        </div>
      </div>
    </div>
  )
}
