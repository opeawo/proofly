import { cn } from '@/lib/cn'
import { formatDateTime } from '@/lib/formatters'
import {
  ArrowRight, Camera, CreditCard, FileText,
  UserPlus, MessageSquare, Clock, CheckCircle2,
} from 'lucide-react'
import type { ReactNode } from 'react'

interface TimelineItem {
  id: string
  type: string
  title: string
  description: string
  timestamp: string
  actor: string
}

interface TimelineProps {
  items: TimelineItem[]
  className?: string
}

const typeIcons: Record<string, ReactNode> = {
  'status-change': <ArrowRight size={14} />,
  'photo-upload': <Camera size={14} />,
  'payment': <CreditCard size={14} />,
  'document': <FileText size={14} />,
  'assignment': <UserPlus size={14} />,
  'note': <MessageSquare size={14} />,
  'clock-in': <Clock size={14} />,
  'clock-out': <CheckCircle2 size={14} />,
}

const typeColors: Record<string, string> = {
  'status-change': 'bg-accent text-white',
  'photo-upload': 'bg-primary-500 text-white',
  'payment': 'bg-success text-white',
  'document': 'bg-warning text-white',
  'assignment': 'bg-primary-700 text-white',
  'note': 'bg-gray-400 text-white',
  'clock-in': 'bg-success text-white',
  'clock-out': 'bg-warning text-white',
}

export default function Timeline({ items, className }: TimelineProps) {
  return (
    <div className={cn('space-y-0', className)}>
      {items.map((item, index) => (
        <div key={item.id} className="flex gap-3">
          {/* Line + dot */}
          <div className="flex flex-col items-center">
            <div
              className={cn(
                'w-7 h-7 rounded-full flex items-center justify-center shrink-0',
                typeColors[item.type] || 'bg-gray-300 text-white'
              )}
            >
              {typeIcons[item.type] || <ArrowRight size={14} />}
            </div>
            {index < items.length - 1 && (
              <div className="w-px flex-1 bg-border min-h-[24px]" />
            )}
          </div>

          {/* Content */}
          <div className="pb-6 flex-1">
            <p className="text-sm font-medium text-text-primary leading-tight">{item.title}</p>
            <p className="text-xs text-text-secondary mt-0.5">{item.description}</p>
            <p className="text-xs text-text-secondary mt-1">
              {item.actor} &middot; {formatDateTime(item.timestamp)}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
