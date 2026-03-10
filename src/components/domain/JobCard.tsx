import { MapPin, Clock, Camera, Users } from 'lucide-react'
import { cn } from '@/lib/cn'
import StatusBadge from './StatusBadge'

interface JobCardProps {
  title: string
  address: string
  clientName?: string
  status: 'upcoming' | 'in-progress' | 'completed'
  photoCount?: number
  estimatedDuration?: string
  installerCount?: number
  borderColor?: string
  onClick?: () => void
  className?: string
}

export default function JobCard({
  title,
  address,
  clientName,
  status,
  photoCount,
  estimatedDuration,
  installerCount,
  borderColor,
  onClick,
  className,
}: JobCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'bg-white rounded-card border border-border p-4 hover:shadow-elevation-1 transition-shadow',
        borderColor && `border-l-4 ${borderColor}`,
        onClick && 'cursor-pointer',
        className
      )}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-display font-semibold text-navy text-sm leading-tight">{title}</h3>
        <StatusBadge status={status} />
      </div>

      {clientName && (
        <p className="text-sm text-text-primary mb-1">{clientName}</p>
      )}

      <div className="flex items-center gap-1 text-text-secondary text-xs mb-3">
        <MapPin size={12} />
        <span>{address}</span>
      </div>

      <div className="flex items-center gap-4 text-xs text-text-secondary">
        {photoCount !== undefined && (
          <span className="flex items-center gap-1">
            <Camera size={12} />
            {photoCount} photos
          </span>
        )}
        {estimatedDuration && (
          <span className="flex items-center gap-1">
            <Clock size={12} />
            {estimatedDuration}
          </span>
        )}
        {installerCount !== undefined && (
          <span className="flex items-center gap-1">
            <Users size={12} />
            {installerCount}
          </span>
        )}
      </div>
    </div>
  )
}
