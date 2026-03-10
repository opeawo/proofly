import React from 'react'
import type { LucideIcon } from 'lucide-react'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Card } from '@/components/ui/Card'

type ChangeType = 'positive' | 'negative' | 'neutral'

interface StatsCardProps {
  title: string
  value: string | number
  change?: string
  changeType?: ChangeType
  icon: LucideIcon
  iconColor?: string
  className?: string
}

const changeStyles: Record<ChangeType, string> = {
  positive: 'text-success bg-success-light',
  negative: 'text-error bg-error-light',
  neutral: 'text-text-secondary bg-gray-100',
}

const changeIcons: Record<ChangeType, LucideIcon> = {
  positive: TrendingUp,
  negative: TrendingDown,
  neutral: Minus,
}

function StatsCard({
  title,
  value,
  change,
  changeType = 'neutral',
  icon: Icon,
  iconColor = 'bg-primary-50 text-primary-500',
  className,
}: StatsCardProps) {
  const ChangeIcon = changeIcons[changeType]

  return (
    <Card variant="elevated" padding="md" className={className}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-text-secondary">{title}</p>
          <p className="mt-1 text-2xl font-semibold text-text-primary">
            {value}
          </p>
          {change && (
            <div className="mt-2 inline-flex items-center gap-1">
              <span
                className={cn(
                  'inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-xs font-medium',
                  changeStyles[changeType]
                )}
              >
                <ChangeIcon size={12} />
                {change}
              </span>
            </div>
          )}
        </div>
        <div
          className={cn(
            'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full',
            iconColor
          )}
        >
          <Icon size={20} />
        </div>
      </div>
    </Card>
  )
}

export { StatsCard }
export type { StatsCardProps }
