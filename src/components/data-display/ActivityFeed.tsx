import { Camera, Clock, FileCheck, CreditCard, ArrowRight, UserPlus } from 'lucide-react'
import { cn } from '@/lib/cn'
import { timeAgo } from '@/lib/formatters'
import type { ReactNode } from 'react'

interface ActivityItem {
  id: string
  type: string
  message: string
  timestamp: string
  actor: string
}

interface ActivityFeedProps {
  items: ActivityItem[]
  maxItems?: number
  className?: string
}

const typeIcons: Record<string, ReactNode> = {
  'photo-upload': <Camera size={14} className="text-primary-500" />,
  'clock-in': <Clock size={14} className="text-success" />,
  'clock-out': <Clock size={14} className="text-warning" />,
  'sign-off': <FileCheck size={14} className="text-success" />,
  'payment': <CreditCard size={14} className="text-primary-500" />,
  'status-change': <ArrowRight size={14} className="text-accent" />,
  'assignment': <UserPlus size={14} className="text-primary-500" />,
}

const typeBgColors: Record<string, string> = {
  'photo-upload': 'bg-primary-50',
  'clock-in': 'bg-success-light',
  'clock-out': 'bg-warning-light',
  'sign-off': 'bg-success-light',
  'payment': 'bg-primary-50',
  'status-change': 'bg-accent/10',
  'assignment': 'bg-primary-50',
}

export default function ActivityFeed({ items, maxItems, className }: ActivityFeedProps) {
  const displayItems = maxItems ? items.slice(0, maxItems) : items

  return (
    <div className={cn('space-y-3', className)}>
      {displayItems.map((item) => (
        <div key={item.id} className="flex items-start gap-3">
          <div
            className={cn(
              'w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5',
              typeBgColors[item.type] || 'bg-gray-100'
            )}
          >
            {typeIcons[item.type] || <ArrowRight size={14} className="text-text-secondary" />}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-text-primary leading-snug">{item.message}</p>
            <p className="text-xs text-text-secondary mt-0.5">{timeAgo(item.timestamp)}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
