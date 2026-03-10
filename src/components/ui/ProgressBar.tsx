import React from 'react'
import { cn } from '@/lib/cn'

type ProgressBarSize = 'sm' | 'md'
type ProgressBarColor = 'primary' | 'success' | 'warning' | 'error'

interface ProgressBarProps {
  value: number
  size?: ProgressBarSize
  color?: ProgressBarColor
  showLabel?: boolean
  className?: string
}

const sizeStyles: Record<ProgressBarSize, string> = {
  sm: 'h-1.5',
  md: 'h-2.5',
}

const fillColors: Record<ProgressBarColor, string> = {
  primary: 'bg-primary-500',
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-error',
}

function ProgressBar({
  value,
  size = 'md',
  color = 'primary',
  showLabel = false,
  className,
}: ProgressBarProps) {
  const clampedValue = Math.min(100, Math.max(0, value))

  return (
    <div className={cn('w-full', className)}>
      {showLabel && (
        <div className="mb-1 flex justify-end">
          <span className="text-xs text-text-secondary">
            {Math.round(clampedValue)}%
          </span>
        </div>
      )}
      <div
        className={cn('w-full overflow-hidden rounded-full bg-gray-100', sizeStyles[size])}
        role="progressbar"
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={cn(
            'h-full rounded-full transition-all duration-300 ease-out',
            fillColors[color]
          )}
          style={{ width: `${clampedValue}%` }}
        />
      </div>
    </div>
  )
}

export { ProgressBar }
export type { ProgressBarProps }
